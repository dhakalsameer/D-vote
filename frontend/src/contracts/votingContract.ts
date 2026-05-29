import { ethers } from "ethers";

// ABI of the Voting Smart Contract
export const VOTING_ABI = [
  "function vote(uint256 _presidentId, uint256 _secretaryId, uint256[] memory _memberIds) external",
  "function hasVoted(address) view returns (bool)",
  "function electionStarted() view returns (bool)",
  "function electionEnded() view returns (bool)",
  "function getAllCandidates() view returns (tuple(uint256 id, string name, string position, bool isFemale, uint256 voteCount, bool exists)[])",
  "function getCandidateVoteCount(uint256 _id) view returns (uint256)",
  "event VoteCast(address indexed voter)"
];

// Address will be updated after deployment
export const VOTING_CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

export const getVotingContract = (signerOrProvider: ethers.Signer | ethers.Provider) => {
  return new ethers.Contract(VOTING_CONTRACT_ADDRESS, VOTING_ABI, signerOrProvider);
};
