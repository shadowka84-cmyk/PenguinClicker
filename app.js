// Contract configuration - UPDATE THESE AFTER DEPLOYMENT
  const CONTRACT_ADDRESS = "0xFA9C868Fc409E21C076Bc8f9788BD6321c81093D";
  const CONTRACT_ABI = [
      "function clickPenguin() public payable",
      "function getClickCount() public view returns (uint256)",
      "function getTotalEthReceived() public view returns (uint256)",
      "event PenguinClicked(address indexed clicker, uint256 amount, uint256 timestamp)"
  ];

  // Global variables
  let provider;
  let signer;
  let contract;
  let userAddress;

  // ETH to USD rate (update this or fetch from an API)
  const ETH_USD_RATE = 3000; // Approximate rate

  // DOM elements
  const connectWalletBtn = document.getElementById('connectWallet');
  const clickButton = document.getElementById('clickButton');
  const penguin = document.getElementById('penguin');
  const ethAmountSlider = document.getElementById('ethAmount');
  const ethValue = document.getElementById('ethValue');
  const usdValue = document.getElementById('usdValue');
  const walletAddressDiv = document.getElementById('walletAddress');
  const messageDiv = document.getElementById('message');
  const totalClicksSpan = document.getElementById('totalClicks');
  const totalEthSpan = document.getElementById('totalEth');

  // Initialize
  document.addEventListener('DOMContentLoaded', () => {
      updateSliderDisplay();
      ethAmountSlider.addEventListener('input', updateSliderDisplay);
      connectWalletBtn.addEventListener('click', connectWallet);
      clickButton.addEventListener('click', handleClick);
      penguin.addEventListener('click', handlePenguinClick);
  });

  function updateSliderDisplay() {
      const ethAmount = parseFloat(ethAmountSlider.value);
      ethValue.textContent = ethAmount.toFixed(4);
      usdValue.textContent = (ethAmount * ETH_USD_RATE).toFixed(2);
  }

  async function connectWallet() {
      try {
          if (typeof window.ethereum === 'undefined') {
              showMessage('Please install MetaMask to use this app!', 'error');
              return;
          }

          // Request account access
          await window.ethereum.request({ method: 'eth_requestAccounts' });

          provider = new ethers.providers.Web3Provider(window.ethereum);

          // Check if on Ethereum Mainnet (chainId 1)
          const network = await provider.getNetwork();
          if (network.chainId !== 1) {
              showMessage('Please switch to Ethereum Mainnet in MetaMask!', 'error');
              return;
          }

          signer = provider.getSigner();
          userAddress = await signer.getAddress();

          // Initialize contract
          contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

          // Update UI
          walletAddressDiv.textContent = `Connected: ${userAddress.slice(0, 6)}...${userAddress.slice(-4)}`;
          connectWalletBtn.textContent = 'Connected';
          connectWalletBtn.disabled = true;
          clickButton.disabled = false;

          showMessage('Wallet connected successfully!', 'success');

          // Load stats
          await updateStats();

          // Listen for account changes
          window.ethereum.on('accountsChanged', handleAccountsChanged);

      } catch (error) {
          console.error('Error connecting wallet:', error);
          showMessage('Failed to connect wallet: ' + error.message, 'error');
      }
  }

  function handleAccountsChanged(accounts) {
      if (accounts.length === 0) {
          // User disconnected wallet
          resetConnection();
      } else {
          // User switched accounts
          window.location.reload();
      }
  }

  function resetConnection() {
      provider = null;
      signer = null;
      contract = null;
      userAddress = null;

      walletAddressDiv.textContent = '';
      connectWalletBtn.textContent = 'Connect Wallet';
      connectWalletBtn.disabled = false;
      clickButton.disabled = true;

      showMessage('Wallet disconnected', 'info');
  }

  async function handleClick() {
      if (!contract) {
          showMessage('Please connect your wallet first', 'error');
          return;
      }

      try {
          clickButton.disabled = true;
          const ethAmount = ethAmountSlider.value;

          showMessage('Processing transaction...', 'info');

          // Send transaction
          const tx = await contract.clickPenguin({
              value: ethers.utils.parseEther(ethAmount)
          });

          showMessage('Transaction sent! Waiting for confirmation...', 'info');

          // Wait for confirmation
          await tx.wait();

          showMessage(`Success! You clicked the penguin with ${ethAmount} ETH!`, 'success');

          // Animate penguin
          animatePenguin();

          // Update stats
          await updateStats();

      } catch (error) {
          console.error('Error clicking penguin:', error);
          if (error.code === 4001) {
              showMessage('Transaction cancelled', 'error');
          } else {
              showMessage('Transaction failed: ' + error.message, 'error');
          }
      } finally {
          clickButton.disabled = false;
      }
  }

  function handlePenguinClick() {
      if (contract && !clickButton.disabled) {
          handleClick();
      } else if (!contract) {
          showMessage('Please connect your wallet first!', 'info');
      }
  }

  function animatePenguin() {
      penguin.classList.add('react');
      setTimeout(() => {
          penguin.classList.remove('react');
      }, 500);
  }

  async function updateStats() {
      try {
          if (!contract) return;

          const totalClicks = await contract.getClickCount();
          const totalEth = await contract.getTotalEthReceived();

          totalClicksSpan.textContent = totalClicks.toString();
          totalEthSpan.textContent = ethers.utils.formatEther(totalEth);

      } catch (error) {
          console.error('Error updating stats:', error);
      }
  }

  function showMessage(message, type) {
      messageDiv.textContent = message;
      messageDiv.className = `message ${type}`;

      if (type === 'success' || type === 'info') {
          setTimeout(() => {
              messageDiv.style.display = 'none';
          }, 5000);
      }
  }


