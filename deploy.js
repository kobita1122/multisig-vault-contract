const hre = require("hardhat");

async function main() {
  const [deployer, owner2, owner3] = await hre.ethers.getSigners();
  
  const MultiSig = await hre.ethers.getContractFactory("MultiSigWallet");
  const wallet = await MultiSig.deploy(
    [deployer.address, owner2.address, owner3.address], 
    2 // Threshold: 2 of 3
  );

  await wallet.waitForDeployment();
  console.log("MultiSig deployed to:", await wallet.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
