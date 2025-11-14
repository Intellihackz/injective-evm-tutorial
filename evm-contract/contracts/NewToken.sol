// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./BankERC20.sol";

contract NewToken is BankERC20 {
    address public owner;
    address public factoryOwner;
    uint256 public mintRoyalty; // basis points (e.g., 100 = 1%)
    uint256 public burnRoyalty; // basis points (e.g., 50 = 0.5%)

    event MintWithRoyalty(address indexed to, uint256 amount, uint256 royaltyPaid);
    event BurnWithRoyalty(address indexed from, uint256 amount, uint256 royaltyPaid);

    constructor(
        string memory _name,
        string memory _symbol,
        uint8 _decimals,
        uint256 _initialSupply,
        uint256 _mintRoyalty,
        uint256 _burnRoyalty,
        address _owner,
        address _factoryOwner
    ) payable BankERC20(_name, _symbol, _decimals) {
        owner = _owner;
        factoryOwner = _factoryOwner; // Factory owner's personal address
        mintRoyalty = _mintRoyalty;
        burnRoyalty = _burnRoyalty;
        _mint(_owner, _initialSupply);
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    // Mint new tokens (pays royalty to factory owner in tokens)
    function mint(address to, uint256 amount) external onlyOwner {
        uint256 royaltyAmount = (amount * mintRoyalty) / 10000; // Calculate royalty
        uint256 netAmount = amount - royaltyAmount;
        
        _mint(to, netAmount);                    // User gets net amount
        if (royaltyAmount > 0) {
            _mint(factoryOwner, royaltyAmount);  // Factory owner gets royalty
        }
        
        emit MintWithRoyalty(to, netAmount, royaltyAmount);
    }

    // Burn tokens (pays royalty to factory owner in tokens)
    function burn(address from, uint256 amount) external onlyOwner {
        uint256 royaltyAmount = (amount * burnRoyalty) / 10000; // Calculate royalty
        uint256 netAmount = amount - royaltyAmount;
        
        _burn(from, amount);                     // Burn full amount from user
        if (royaltyAmount > 0) {
            _mint(factoryOwner, royaltyAmount);  // Factory owner gets royalty
        }
        
        emit BurnWithRoyalty(from, netAmount, royaltyAmount);
    }

    // Update royalty settings
    function setRoyalties(uint256 _mintRoyalty, uint256 _burnRoyalty) external onlyOwner {
        mintRoyalty = _mintRoyalty;
        burnRoyalty = _burnRoyalty;
    }
}
