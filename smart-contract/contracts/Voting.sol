// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/access/Ownable.sol";

contract Voting is Ownable {
    struct Candidate {
        uint256 id;
        string name;
        string position;
        bool isFemale;
        uint256 voteCount;
        bool exists;
    }

    mapping(uint256 => Candidate) public candidates;
    uint256[] public candidateIds;
    mapping(address => bool) public hasVoted;
    
    bool public electionStarted;
    bool public electionEnded;

    event CandidateAdded(uint256 indexed id, string name, string position);
    event VoteCast(address indexed voter);
    event ElectionStatusChanged(bool started, bool ended);

    constructor() Ownable(msg.sender) {
        electionStarted = false;
        electionEnded = false;
    }

    function addCandidate(
        uint256 _id,
        string memory _name,
        string memory _position,
        bool _isFemale
    ) external onlyOwner {
        require(!candidates[_id].exists, "Candidate already exists");
        candidates[_id] = Candidate(_id, _name, _position, _isFemale, 0, true);
        candidateIds.push(_id);
        emit CandidateAdded(_id, _name, _position);
    }

    function startElection() external onlyOwner {
        electionStarted = true;
        electionEnded = false;
        emit ElectionStatusChanged(true, false);
    }

    function endElection() external onlyOwner {
        electionEnded = true;
        emit ElectionStatusChanged(electionStarted, true);
    }

    function vote(
        uint256 _presidentId,
        uint256 _secretaryId,
        uint256[] memory _memberIds
    ) external {
        require(electionStarted && !electionEnded, "Election is not active");
        require(!hasVoted[msg.sender], "Already voted");
        
        // 1. Validate President
        require(candidates[_presidentId].exists, "President candidate doesn't exist");
        require(keccak256(bytes(candidates[_presidentId].position)) == keccak256(bytes("President")), "Invalid President selection");

        // 2. Validate Secretary
        require(candidates[_secretaryId].exists, "Secretary candidate doesn't exist");
        require(keccak256(bytes(candidates[_secretaryId].position)) == keccak256(bytes("Secretary")), "Invalid Secretary selection");

        // 3. Validate General Members (Selected = 7)
        require(_memberIds.length == 7, "Must select exactly 7 general members");
        
        uint256 femaleCount = 0;
        for (uint i = 0; i < _memberIds.length; i++) {
            uint256 mId = _memberIds[i];
            require(candidates[mId].exists, "Member candidate doesn't exist");
            require(keccak256(bytes(candidates[mId].position)) == keccak256(bytes("General Member")), "Invalid Member selection");
            
            if (candidates[mId].isFemale) {
                femaleCount++;
            }
            
            // Increment member vote
            candidates[mId].voteCount++;
        }

        // 4. Validate Female Quota (Selected >= 2)
        require(femaleCount >= 2, "Must select at least 2 female members");

        // Increment President and Secretary votes
        candidates[_presidentId].voteCount++;
        candidates[_secretaryId].voteCount++;

        hasVoted[msg.sender] = true;
        emit VoteCast(msg.sender);
    }

    function getCandidateVoteCount(uint256 _id) external view returns (uint256) {
        require(candidates[_id].exists, "Candidate doesn't exist");
        return candidates[_id].voteCount;
    }

    function getAllCandidates() external view returns (Candidate[] memory) {
        Candidate[] memory allCandidates = new Candidate[](candidateIds.length);
        for (uint i = 0; i < candidateIds.length; i++) {
            allCandidates[i] = candidates[candidateIds[i]];
        }
        return allCandidates;
    }
}
