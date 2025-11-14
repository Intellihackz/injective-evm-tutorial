const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("🧑🏽‍💻 Running test as:", deployer.address);

  // Injective wINJ precompile address
  const WINJ_ADDRESS = "0x0000000088827d2d103ee2d9A6b781773AE03FfB"; // official wINJ

  // Deploy the TokenFactory
  const TokenFactory = await ethers.getContractFactory("TokenFactory");
  const factory = await TokenFactory.deploy(WINJ_ADDRESS, ethers.parseUnits("0.01", 18));
  await factory.waitForDeployment();
  console.log("🏗️ Factory deployed at:", await factory.getAddress());

  // Check wINJ balance
  const wINJ = await ethers.getContractAt("IERC20", WINJ_ADDRESS);
  const winjBalance = await wINJ.balanceOf(deployer.address);
  console.log("💰 Your wINJ balance:", ethers.formatUnits(winjBalance, 18));
  
  if (winjBalance < ethers.parseUnits("0.01", 18)) {
    throw new Error("Insufficient wINJ balance. You need at least 0.01 wINJ to deploy a token.");
  }

  // Approve TokenFactory to use wINJ (use standard ERC20 interface)
  const approveTx = await wINJ.approve(await factory.getAddress(), ethers.parseUnits("0.01", 18));
  await approveTx.wait();
  console.log("✅ Approved deploy fee in wINJ");

  // Deploy a new token via the factory
  // Note: Must send 1 INJ to cover Bank Module denom creation fee
  const tx = await factory.deployToken(
    "ZephyrToken",
    "ZPH",
    18,
    ethers.parseUnits("1000000", 18), // 1M supply
    100, // mint royalty 1%
    50,   // burn royalty 0.5%
    { value: ethers.parseEther("1") } // 1 INJ for denom creation
  );
  const receipt = await tx.wait();

  const event = receipt.logs.find(
    (log) => log.fragment && log.fragment.name === "TokenDeployed"
  );
  if (!event) throw new Error("TokenDeployed event not found");

  console.log("🎉 Token deployed at:", event.args.tokenAddress);
  console.log("Transaction Hash:", receipt.hash);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
