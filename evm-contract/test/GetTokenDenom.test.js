const { ethers } = require("hardhat");

async function main() {
  const TOKEN_ADDRESS = "0x93cB7C3a11aA511a72993134C36E81bf3cA8EC29";
  
  console.log("🔍 Token Contract Address:", TOKEN_ADDRESS);
  console.log("\n📝 Your token's denom in Bank Module:");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  
  // The denom format for factory tokens on Injective
  const denom = `factory/${TOKEN_ADDRESS.toLowerCase()}/ZPH`;
  console.log(denom);
  
  console.log("\n🌐 Search for your token on:");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("1. Injective Explorer:");
  console.log("   https://testnet.explorer.injective.network/");
  console.log("   Search by denom:", denom);
  
  console.log("\n2. Or search by your address to see balance:");
  console.log("   https://testnet.explorer.injective.network/account/0x2a8d529ed3A008638BFfC8BCBA7e284F347EA3f4");
  
  console.log("\n3. BlockScout (for contract code only):");
  console.log("   https://testnet.blockscout.injective.network/address/" + TOKEN_ADDRESS);
  console.log("   (Shows contract, but not Bank Module data)");

  console.log("\n💡 Note: The token data lives in Bank Module,");
  console.log("   so EVM explorers show limited info.");
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
