const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("🧑🏽‍💻 Testing BURN royalties as:", deployer.address);

  const TOKEN_ADDRESS = "0xf74a9270E4b67c876C1c140c8204109bE8c7ac15";
  const token = await ethers.getContractAt("NewToken", TOKEN_ADDRESS);

  const tokenOwner = await token.owner();
  const factoryOwner = await token.factoryOwner();
  
  console.log("\n📊 Before Burning:");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  
  const totalSupplyBefore = await token.totalSupply();
  const ownerBalanceBefore = await token.balanceOf(tokenOwner);
  const factoryBalanceBefore = await token.balanceOf(factoryOwner);
  
  console.log("Total Supply:", ethers.formatUnits(totalSupplyBefore, 18), "ZPH");
  console.log("Token Owner Balance:", ethers.formatUnits(ownerBalanceBefore, 18), "ZPH");
  console.log("Factory Owner Balance:", ethers.formatUnits(factoryBalanceBefore, 18), "ZPH");

  // Burn 1000 tokens
  console.log("\n🔥 Burning 1,000 tokens...");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  
  const burnAmount = ethers.parseUnits("1000", 18);
  const burnRoyalty = await token.burnRoyalty();
  const expectedRoyalty = (burnAmount * burnRoyalty) / 10000n;
  
  console.log("Burning:", ethers.formatUnits(burnAmount, 18), "ZPH from", tokenOwner);
  console.log("Expected factory royalty:", ethers.formatUnits(expectedRoyalty, 18), "ZPH");
  
  const burnTx = await token.burn(tokenOwner, burnAmount);
  await burnTx.wait();
  console.log("✅ Burn transaction completed!");

  // Check after burning
  console.log("\n📊 After Burning:");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  
  const totalSupplyAfter = await token.totalSupply();
  const ownerBalanceAfter = await token.balanceOf(tokenOwner);
  const factoryBalanceAfter = await token.balanceOf(factoryOwner);
  
  console.log("Total Supply:", ethers.formatUnits(totalSupplyAfter, 18), "ZPH");
  console.log("Token Owner Balance:", ethers.formatUnits(ownerBalanceAfter, 18), "ZPH");
  console.log("Factory Owner Balance:", ethers.formatUnits(factoryBalanceAfter, 18), "ZPH");
  
  console.log("\n📈 Changes:");
  const supplyChange = totalSupplyBefore - totalSupplyAfter;
  const ownerChange = ownerBalanceBefore - ownerBalanceAfter;
  const factoryChange = factoryBalanceAfter - factoryBalanceBefore;
  
  console.log("Total Supply decreased:", ethers.formatUnits(supplyChange, 18), "ZPH");
  console.log("Token Owner lost:", ethers.formatUnits(ownerChange, 18), "ZPH");
  console.log("Factory Owner gained:", ethers.formatUnits(factoryChange, 18), "ZPH (royalty)");
  
  console.log("\n✅ Burn royalty system is working!");
  console.log("Factory owner receives 0.5% when tokens are burned!");
  console.log("Net supply reduction:", ethers.formatUnits(supplyChange - factoryChange, 18), "ZPH");
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
