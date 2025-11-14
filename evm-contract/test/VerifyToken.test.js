const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("🔍 Verifying token as:", deployer.address);

  // Your deployed token address
  const TOKEN_ADDRESS = "0xf74a9270E4b67c876C1c140c8204109bE8c7ac15";

  // Get token contract instance
  const token = await ethers.getContractAt("NewToken", TOKEN_ADDRESS);

  // Fetch token details
  console.log("\n📊 Token Details:");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  
  const name = await token.name();
  console.log("Name:", name);
  
  const symbol = await token.symbol();
  console.log("Symbol:", symbol);
  
  const decimals = await token.decimals();
  console.log("Decimals:", decimals.toString());
  
  const totalSupply = await token.totalSupply();
  console.log("Total Supply:", ethers.formatUnits(totalSupply, decimals));
  
  const owner = await token.owner();
  console.log("Token Owner:", owner);
  
  const factoryOwner = await token.factoryOwner();
  console.log("Factory Owner (Royalty Recipient):", factoryOwner);
  
  const mintRoyalty = await token.mintRoyalty();
  console.log("Mint Royalty:", mintRoyalty.toString(), "basis points");
  
  const burnRoyalty = await token.burnRoyalty();
  console.log("Burn Royalty:", burnRoyalty.toString(), "basis points");

  // Check owner's balance
  console.log("\n💰 Owner Balance:");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  const balance = await token.balanceOf(owner);
  console.log("Balance:", ethers.formatUnits(balance, decimals), symbol);

  // Get Bank Module contract address (where data is actually stored)
  const BANK_MODULE = "0x0000000000000000000000000000000000000064";
  console.log("\n🏦 Bank Module Address:", BANK_MODULE);
  console.log("(This is where the actual token data lives)");
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
