# Penguin Clicker 🐧

A fun Web3 game where you can click a penguin and tip it with ETH! Each click sends your chosen amount of Ethereum to the smart contract, and the penguin reacts with a cute animation.

## Features

- Click the penguin to send ETH
- Adjustable tip amount with slider (0.0001 to 0.1 ETH)
- Real-time statistics (total clicks and ETH received)
- MetaMask integration
- Animated penguin reactions
- Transaction tracking on blockchain

## Setup Instructions

### Prerequisites

- Node.js and npm installed
- MetaMask browser extension
- Some test ETH (for testing on testnets)

### 1. Deploy the Smart Contract

**Option A: Using Remix IDE (Easiest)**

1. Go to [Remix IDE](https://remix.ethereum.org/)
2. Create a new file `PenguinClicker.sol`
3. Copy the contents from `contracts/PenguinClicker.sol`
4. Compile the contract (Solidity 0.8.0+)
5. Deploy to your chosen network:
   - For testing: Sepolia, Goerli, or Mumbai testnet
   - For production: Ethereum Mainnet or Polygon
6. Copy the deployed contract address

**Option B: Using Hardhat**

```bash
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
npx hardhat init
# Follow prompts to create a basic project
# Copy PenguinClicker.sol to contracts/
# Configure hardhat.config.js with your network settings
npx hardhat compile
npx hardhat run scripts/deploy.js --network sepolia
```

### 2. Configure the Frontend

1. Open `app.js`
2. Update the `CONTRACT_ADDRESS` with your deployed contract address:
   ```javascript
   const CONTRACT_ADDRESS = "0xYourContractAddressHere";
   ```
3. Optionally update the `ETH_USD_RATE` for accurate USD estimates

### 3. Run the Website

**Option A: Simple HTTP Server**

```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx http-server
```

Then open `http://localhost:8000` in your browser

**Option B: Live Server (VS Code)**

1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"

### 4. Connect and Play

1. Make sure MetaMask is installed and connected to the same network as your contract
2. Click "Connect Wallet"
3. Adjust the slider to choose your tip amount
4. Click the penguin or the "Click Penguin!" button
5. Confirm the transaction in MetaMask
6. Watch the penguin react!

## Network Configuration

### Testnets (Recommended for Testing)

- **Sepolia**: Get free ETH from [Sepolia Faucet](https://sepoliafaucet.com/)
- **Goerli**: Get free ETH from [Goerli Faucet](https://goerlifaucet.com/)
- **Mumbai** (Polygon): Get free MATIC from [Mumbai Faucet](https://faucet.polygon.technology/)

### Mainnet (Production)

Deploy to Ethereum Mainnet or Polygon Mainnet when ready for real users. Remember that mainnet requires real ETH/MATIC for gas fees.

## Smart Contract Functions

- `clickPenguin()`: Send ETH and register a click
- `getClickCount()`: View total number of clicks
- `getTotalEthReceived()`: View total ETH received
- `getRecentClicks(count)`: View recent click history

## Cost Estimates

- Contract deployment: ~0.001-0.003 ETH gas fee
- Each click transaction: ~0.0001-0.0005 ETH gas fee (varies by network)
- User tip: Your chosen amount (starts at 0.01 ETH / ~$30)

## Security Notes

- The contract does not have a withdrawal function, so ETH sent is permanently locked
- If you want to add withdrawal functionality, add an owner-only withdraw function
- Always test on testnets before deploying to mainnet
- Consider adding reentrancy guards if you add withdrawal functions

## Customization Ideas

- Add different penguin reactions based on tip amount
- Create leaderboard of top clickers
- Add NFT rewards for milestone clicks
- Implement withdrawal to a charity wallet
- Add sound effects
- Track individual user click history

## Troubleshooting

**"Please install MetaMask"**
- Install the MetaMask browser extension

**"Failed to connect wallet"**
- Check that MetaMask is unlocked
- Make sure you're on the correct network

**"Transaction failed"**
- Ensure you have enough ETH for gas + tip amount
- Try increasing gas limit in MetaMask

**Penguin doesn't click**
- Make sure wallet is connected
- Check that CONTRACT_ADDRESS is set correctly in app.js
- Open browser console (F12) to check for errors

## License

MIT License - Feel free to use and modify!
