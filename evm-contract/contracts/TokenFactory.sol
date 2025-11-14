// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./NewToken.sol";

interface IwINJ {
    function deposit() external payable;
    function withdraw(uint256 wad) external;
    function transferFrom(address from, address to, uint256 value) external returns (bool);
}

contract TokenFactory {
    address public immutable owner;
    address public immutable wINJ;
    uint256 public deployFee; // in wINJ

    event TokenDeployed(
        address indexed creator,
        address tokenAddress,
        string name,
        string symbol,
        uint8 decimals,
        uint256 initialSupply
    );

    constructor(address _wINJ, uint256 _deployFee) {
        owner = msg.sender;
        wINJ = _wINJ;
        deployFee = _deployFee;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    function setDeployFee(uint256 _newFee) external onlyOwner {
        deployFee = _newFee;
    }

    function deployToken(
        string memory _name,
        string memory _symbol,
        uint8 _decimals,
        uint256 _initialSupply,
        uint256 _mintRoyalty,
        uint256 _burnRoyalty
    ) external payable returns (address) {
        // charge deployer in wINJ
        require(IwINJ(wINJ).transferFrom(msg.sender, owner, deployFee), "wINJ transfer failed");

        // deploy new token (forward INJ for denom creation fee)
        NewToken token = new NewToken{value: msg.value}(
            _name,
            _symbol,
            _decimals,
            _initialSupply,
            _mintRoyalty,
            _burnRoyalty,
            msg.sender,
            owner  // Pass factory owner address for royalty collection
        );

        emit TokenDeployed(msg.sender, address(token), _name, _symbol, _decimals, _initialSupply);
        return address(token);
    }
}