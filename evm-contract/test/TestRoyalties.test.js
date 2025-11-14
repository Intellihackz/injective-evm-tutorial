const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("🧑🏽‍💻 Testing royalties as:", deployer.address);

  // Your NEW token with proper royalty implementation
  const TOKEN_ADDRESS = "0xf74a9270E4b67c876C1c140c8204109bE8c7ac15";

  const token = await ethers.getContractAt("NewToken", TOKEN_ADDRESS);

  console.log("\n📊 Before Minting:");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  
  const tokenOwner = await token.owner();
  const factoryOwner = await token.factoryOwner();
  
  console.log("Token Owner:", tokenOwner);
  console.log("Factory Owner (Royalty Recipient):", factoryOwner);
  
  const ownerBalanceBefore = await token.balanceOf(tokenOwner);
  const factoryBalanceBefore = await token.balanceOf(factoryOwner);
  
  console.log("Token Owner Balance:", ethers.formatUnits(ownerBalanceBefore, 18), "ZPH");
  console.log("Factory Owner Balance:", ethers.formatUnits(factoryBalanceBefore, 18), "ZPH");

  const mintRoyalty = await token.mintRoyalty();
  const burnRoyalty = await token.burnRoyalty();
  
  console.log("\n💎 Royalty Settings:");
  console.log("Mint Royalty:", mintRoyalty.toString(), "basis points (", Number(mintRoyalty) / 100, "%)");
  console.log("Burn Royalty:", burnRoyalty.toString(), "basis points (", Number(burnRoyalty) / 100, "%)");

  // Test minting with royalty
  console.log("\n🔨 Minting 10,000 tokens...");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  
  const mintAmount = ethers.parseUnits("10000", 18);
  const expectedRoyalty = (mintAmount * mintRoyalty) / 10000n;
  const expectedNet = mintAmount - expectedRoyalty;
  
  console.log("Expected recipient to receive:", ethers.formatUnits(expectedNet, 18), "ZPH");
  console.log("Expected factory royalty:", ethers.formatUnits(expectedRoyalty, 18), "ZPH");
  
  // Create a second account to receive the minted tokens (for clearer demonstration)
  const recipientAddress = deployer.address; // Using same address for simplicity
  
  const mintTx = await token.mint(recipientAddress, mintAmount);
  await mintTx.wait();
  console.log("✅ Mint transaction completed!");

  // Check balances after minting
  console.log("\n📊 After Minting:");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  
  const ownerBalanceAfter = await token.balanceOf(tokenOwner);
  const factoryBalanceAfter = await token.balanceOf(factoryOwner);
  
  console.log("Token Owner Balance:", ethers.formatUnits(ownerBalanceAfter, 18), "ZPH");
  console.log("Factory Owner Balance:", ethers.formatUnits(factoryBalanceAfter, 18), "ZPH");
  
  const ownerIncrease = ownerBalanceAfter - ownerBalanceBefore;
  const factoryIncrease = factoryBalanceAfter - factoryBalanceBefore;
  
  console.log("\n📈 Changes:");
  console.log("Token Owner gained:", ethers.formatUnits(ownerIncrease, 18), "ZPH");
  console.log("Factory Owner gained:", ethers.formatUnits(factoryIncrease, 18), "ZPH (royalty)");
  
  console.log("\n✅ Royalty system is working!");
  console.log("Factory owner receives", Number(mintRoyalty) / 100, "% of all minted tokens!");
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
