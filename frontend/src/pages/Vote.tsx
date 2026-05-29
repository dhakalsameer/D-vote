import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";
import { ethers } from "ethers";
import { getVotingContract } from "../contracts/votingContract";
import toast from "react-hot-toast";
import type { Candidate } from "../types/candidate";
import CandidateCard from "../components/CandidateCard";

const Vote = () => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [selectedPresident, setSelectedPresident] = useState<Candidate | null>(null);
  const [selectedSecretary, setSelectedSecretary] = useState<Candidate | null>(null);
  const [selectedMembers, setSelectedMembers] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/candidates/");
      setCandidates(response.data);
    } catch (error) {
      console.error("Error fetching candidates:", error);
    }
  };

  const handlePresidentSelect = (candidate: Candidate) => {
    setSelectedPresident(candidate);
    toast.success(`Selected ${candidate.name} for President`, { id: "president" });
  };

  const handleSecretarySelect = (candidate: Candidate) => {
    setSelectedSecretary(candidate);
    toast.success(`Selected ${candidate.name} for Secretary`, { id: "secretary" });
  };

  const handleMemberSelect = (candidate: Candidate) => {
    const exists = selectedMembers.find((m) => m.id === candidate.id);
    if (exists) {
      setSelectedMembers(selectedMembers.filter((m) => m.id !== candidate.id));
    } else {
      if (selectedMembers.length >= 7) {
        toast.error("Maximum 7 general members allowed");
        return;
      }
      setSelectedMembers([...selectedMembers, candidate]);
    }
  };

  const femaleMembersCount = selectedMembers.filter(
    (m) => m.gender.toLowerCase() === "female"
  ).length;

  const validateVote = () => {
    if (!selectedPresident) {
      toast.error("Please select a President");
      return false;
    }
    if (!selectedSecretary) {
      toast.error("Please select a Secretary");
      return false;
    }
    if (selectedMembers.length !== 7) {
      toast.error(`Please select 7 members (Currently: ${selectedMembers.length})`);
      return false;
    }
    if (femaleMembersCount < 2) {
      toast.error(`Female quota not met (Minimum: 2, Selected: ${femaleMembersCount})`);
      return false;
    }
    return true;
  };

  const isVoteValid = !!selectedPresident && !!selectedSecretary && selectedMembers.length === 7 && femaleMembersCount >= 2;

  const castVote = async () => {
    if (!validateVote()) return;

    try {
      setLoading(true);
      if (!(window as any).ethereum) throw new Error("MetaMask not found");

      const provider = new ethers.BrowserProvider((window as any).ethereum);
      const signer = await provider.getSigner();
      const contract = getVotingContract(signer);

      const tx = await contract.vote(
        selectedPresident!.id,
        selectedSecretary!.id,
        selectedMembers.map(m => m.id)
      );

      toast.loading("Authenticating with Blockchain...", { id: "vote-tx" });
      await tx.wait();
      toast.success("Vote securely recorded on Ledger", { id: "vote-tx" });
      
      setSelectedPresident(null);
      setSelectedSecretary(null);
      setSelectedMembers([]);
    } catch (error: any) {
      console.error(error);
      toast.error(error.reason || "Blockchain communication failed", { id: "vote-tx" });
    } finally {
      setLoading(false);
    }
  };

  const presidents = candidates.filter((c) => c.position === "President");
  const secretaries = candidates.filter((c) => c.position === "Secretary");
  const members = candidates.filter((c) => c.position === "General Member");

  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30">
      <Navbar />
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-32">
        <header className="mb-24 flex flex-col gap-4">
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase leading-[0.8]">
            SECURE <span className="text-white/10">BALLOT</span>
          </h1>
          <div className="flex items-center gap-6">
            <div className="h-px w-20 bg-purple-500"></div>
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40">Immutable Voting Protocol</p>
          </div>
        </header>

        {/* President Section */}
        <section className="mb-32">
          <div className="flex items-baseline justify-between mb-12 border-b border-white/10 pb-6">
            <div className="flex items-baseline gap-4">
              <span className="text-5xl font-black text-white/10 italic">01</span>
              <h2 className="text-2xl font-black uppercase tracking-widest">President</h2>
            </div>
            <span className={`text-[10px] font-black uppercase tracking-widest ${selectedPresident ? "text-purple-500" : "text-white/20"}`}>
              {selectedPresident ? "Selection Complete" : "Required"}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-white/10 border border-white/10">
            {presidents.map((c) => (
              <CandidateCard
                key={c.id}
                candidate={c}
                isSelected={selectedPresident?.id === c.id}
                onSelect={handlePresidentSelect}
              />
            ))}
          </div>
        </section>

        {/* Secretary Section */}
        <section className="mb-32">
          <div className="flex items-baseline justify-between mb-12 border-b border-white/10 pb-6">
            <div className="flex items-baseline gap-4">
              <span className="text-5xl font-black text-white/10 italic">02</span>
              <h2 className="text-2xl font-black uppercase tracking-widest">Secretary</h2>
            </div>
            <span className={`text-[10px] font-black uppercase tracking-widest ${selectedSecretary ? "text-purple-500" : "text-white/20"}`}>
              {selectedSecretary ? "Selection Complete" : "Required"}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-white/10 border border-white/10">
            {secretaries.map((c) => (
              <CandidateCard
                key={c.id}
                candidate={c}
                isSelected={selectedSecretary?.id === c.id}
                onSelect={handleSecretarySelect}
              />
            ))}
          </div>
        </section>

        {/* Members Section */}
        <section className="mb-48">
          <div className="flex items-baseline justify-between mb-12 border-b border-white/10 pb-6">
            <div className="flex items-baseline gap-4">
              <span className="text-5xl font-black text-white/10 italic">03</span>
              <h2 className="text-2xl font-black uppercase tracking-widest">General Members</h2>
            </div>
            <div className="flex gap-8">
              <div className="flex flex-col items-end">
                <span className="text-xl font-black tabular-nums">{selectedMembers.length} / 7</span>
                <span className="text-[8px] font-black uppercase tracking-widest text-white/40 leading-none">Selected</span>
              </div>
              <div className="flex flex-col items-end">
                <span className={`text-xl font-black tabular-nums ${femaleMembersCount >= 2 ? "text-purple-500" : "text-white/20"}`}>{femaleMembersCount} / 2</span>
                <span className="text-[8px] font-black uppercase tracking-widest text-white/40 leading-none">Females</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-white/10 border border-white/10">
            {members.map((c) => (
              <CandidateCard
                key={c.id}
                candidate={c}
                isSelected={selectedMembers.some(m => m.id === c.id)}
                onSelect={handleMemberSelect}
              />
            ))}
          </div>
        </section>

        <div className="fixed bottom-0 left-0 w-full p-8 z-50 pointer-events-none">
          <button
            onClick={castVote}
            disabled={loading}
            className={`w-full py-8 text-2xl font-black uppercase tracking-[0.2em] transition-all duration-500 flex items-center justify-center gap-6 pointer-events-auto ${
              loading 
                ? "bg-white/10 text-white/20 cursor-not-allowed" 
                : isVoteValid 
                  ? "bg-white text-black hover:bg-purple-500 hover:text-white" 
                  : "bg-white/5 text-white/20 cursor-not-allowed"
            }`}
          >
            {loading ? "TRANSACTION IN PROGRESS" : "FINALIZE & SUBMIT VOTE"}
            {!loading && <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Vote;
