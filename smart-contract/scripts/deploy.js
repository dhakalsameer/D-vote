import hre from "hardhat";

async function main() {
  const Voting = await hre.ethers.getContractFactory("Voting");
  const voting = await Voting.deploy();

  await voting.waitForDeployment();

  const address = await voting.getAddress();
  console.log("Voting contract deployed to:", address);
  
  console.log("\n--- ACTION REQUIRED ---");
  console.log("Update the 'VOTING_CONTRACT_ADDRESS' in 'frontend/src/contracts/votingContract.ts' with the address above.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
