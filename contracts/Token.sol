// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;



contract Token is ERC20, Ownable {
    uint256 public immutable MAX_SUPPLY;

    constructor(
        string memory name,
        string memory symbol,
        uint256 maxSupply
    ) ERC20(name, symbol) {
        MAX_SUPPLY = maxSupply;
        _mint(msg.sender, maxSupply); // Mint all to owner at deployment
    }
}