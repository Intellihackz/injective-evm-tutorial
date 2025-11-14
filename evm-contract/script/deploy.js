const { gasReporter } = require("../hardhat.config");

async function main() {
  const Token = await ethers.getContractFactory("MyToken");

  // Deploy the contract (constructor args: name, symbol, decimals)
  const token = await Token.deploy("ZephyrToken", "ZPH", 18, {
    gasPrice: 160e6,
    gasLimit: 2e6,
  });

  // Wait for deployment confirmation
  await token.waitForDeployment();

  // Log deployed contract address
  const tokenAddress = await token.getAddress();
  console.log(`✅ Token deployed successfully!`);
  console.log(`📍 Contract address: ${tokenAddress}`);
}

main()
  .then(() => {
    console.log("Deployment script executed successfully.");
    process.exit(0);
  })
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
