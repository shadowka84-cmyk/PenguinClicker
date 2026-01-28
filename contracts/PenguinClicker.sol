// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract PenguinClicker {
    uint256 public totalClicks;
    uint256 public totalEthReceived;

    event PenguinClicked(address indexed clicker, uint256 amount, uint256 timestamp);

    struct Click {
        address clicker;
        uint256 amount;
        uint256 timestamp;
    }

    Click[] public clickHistory;

    function clickPenguin() public payable {
        require(msg.value > 0, "Must send ETH to click the penguin");

        totalClicks++;
        totalEthReceived += msg.value;

        clickHistory.push(Click({
            clicker: msg.sender,
            amount: msg.value,
            timestamp: block.timestamp
        }));

        emit PenguinClicked(msg.sender, msg.value, block.timestamp);
    }

    function getClickCount() public view returns (uint256) {
        return totalClicks;
    }

    function getTotalEthReceived() public view returns (uint256) {
        return totalEthReceived;
    }

    function getRecentClicks(uint256 count) public view returns (Click[] memory) {
        uint256 length = clickHistory.length;
        uint256 returnCount = count > length ? length : count;
        Click[] memory recent = new Click[](returnCount);

        for (uint256 i = 0; i < returnCount; i++) {
            recent[i] = clickHistory[length - returnCount + i];
        }

        return recent;
    }
}
