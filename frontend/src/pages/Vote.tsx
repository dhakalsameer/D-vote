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
    <div className="min-h-screen bg-[#030014] text-white overflow-x-hidden pb-40">
      <Navbar />
      
      <main className="relative pt-40 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Background Glows */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/10 blur-[150px] rounded-full -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full -z-10"></div>

        <header className="mb-24 space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full">
            <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
            <span className="text-xs font-bold tracking-widest uppercase text-purple-400">Secure Voting Protocol</span>
          </div>
          <h1 className="text-6xl md:text-9xl font-black leading-[0.8] tracking-tight">
            THE <span className="text-gradient">BALLOT</span>
          </h1>
          <p className="text-lg text-white/50 max-w-2xl font-medium pt-4 border-l-2 border-purple-500/30 pl-6">
            Your identity is encrypted. Your vote is immutable. Select your representatives and confirm your submission on the Ethereum Ledger.
          </p>
        </header>

        {/* President Section */}
        <section className="mb-32">
          <div className="flex items-end justify-between mb-12 group">
            <div className="flex items-center gap-6">
              <span className="text-7xl font-black text-white/5 tracking-tighter group-hover:text-purple-500/20 transition-colors">01</span>
              <div>
                <h2 className="text-4xl font-black uppercase tracking-tight">President</h2>
                <p className="text-xs font-bold text-white/40 uppercase tracking-widest pt-1">Select one candidate</p>
              </div>
            </div>
            {selectedPresident && (
              <div className="flex items-center gap-3 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-xl text-green-400">
                 <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                 </svg>
                 <span className="text-xs font-bold uppercase tracking-widest">Selection Complete</span>
              </div>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
          <div className="flex items-end justify-between mb-12 group">
            <div className="flex items-center gap-6">
              <span className="text-7xl font-black text-white/5 tracking-tighter group-hover:text-blue-500/20 transition-colors">02</span>
              <div>
                <h2 className="text-4xl font-black uppercase tracking-tight">Secretary</h2>
                <p className="text-xs font-bold text-white/40 uppercase tracking-widest pt-1">Select one candidate</p>
              </div>
            </div>
            {selectedSecretary && (
              <div className="flex items-center gap-3 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-xl text-green-400">
                 <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                 </svg>
                 <span className="text-xs font-bold uppercase tracking-widest">Selection Complete</span>
              </div>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
        <section className="mb-32">
          <div className="flex items-end justify-between mb-12 group">
            <div className="flex items-center gap-6">
              <span className="text-7xl font-black text-white/5 tracking-tighter group-hover:text-cyan-500/20 transition-colors">03</span>
              <div>
                <h2 className="text-4xl font-black uppercase tracking-tight">General Members</h2>
                <p className="text-xs font-bold text-white/40 uppercase tracking-widest pt-1">Select exactly 7 candidates</p>
              </div>
            </div>
            <div className="flex gap-6">
               <div className={`glass-card p-4 flex flex-col items-center justify-center min-w-[120px] transition-all ${selectedMembers.length === 7 ? "border-green-500/30 text-green-400" : "border-white/10"}`}>
                  <span className="text-2xl font-black">{selectedMembers.length} / 7</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">Selected</span>
               </div>
               <div className={`glass-card p-4 flex flex-col items-center justify-center min-w-[120px] transition-all ${femaleMembersCount >= 2 ? "border-green-500/30 text-green-400" : "border-white/10"}`}>
                  <span className="text-2xl font-black">{femaleMembersCount} / 2</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">Female Quota</span>
               </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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

        {/* Floating Submit Action */}
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 w-[90%] max-w-4xl z-50">
           <div className={`glass-card p-4 transition-all duration-500 ${isVoteValid ? "bg-white/10 border-purple-500/50 shadow-[0_-20px_50px_rgba(147,51,234,0.2)]" : "opacity-90"}`}>
             <button
               onClick={castVote}
               disabled={loading}
               className={`w-full py-6 rounded-2xl text-xl font-black uppercase tracking-[0.2em] transition-all duration-500 flex items-center justify-center gap-4 ${
                 loading 
                   ? "bg-white/5 text-white/20 cursor-not-allowed" 
                   : isVoteValid 
                     ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:scale-[1.02] shadow-lg active:scale-95" 
                     : "bg-white/5 text-white/20 cursor-not-allowed"
               }`}
             >
               {loading ? (
                 <>
                   <span className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></span>
                   <span>Processing Transaction...</span>
                 </>
               ) : (
                 <>
                   <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                   </svg>
                   <span>{isVoteValid ? "Finalize & Cast Secure Vote" : "Incomplete Selection"}</span>
                 </>
               )}
             </button>
           </div>
        </div>
      </main>
    </div>
  );
};

export default Vote;