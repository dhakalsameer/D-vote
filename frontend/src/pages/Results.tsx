import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { getVotingContract } from "../contracts/votingContract";
import axios from "axios";

interface BlockchainCandidate {
  id: bigint;
  name: string;
  position: string;
  isFemale: boolean;
  voteCount: bigint;
  exists: boolean;
}

const Results = () => {
  const [results, setResults] = useState<BlockchainCandidate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      if (!(window as any).ethereum) throw new Error("MetaMask not found");

      const provider = new ethers.BrowserProvider((window as any).ethereum);
      const contract = getVotingContract(provider);

      const allCandidates = await contract.getAllCandidates();
      setResults(allCandidates);
    } catch (error) {
      console.error("Error fetching results:", error);
    } finally {
      setLoading(false);
    }
  };

  const presidents = results.filter((c) => c.position === "President");
  const secretaries = results.filter((c) => c.position === "Secretary");
  const members = results.filter((c) => c.position === "General Member");

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center text-white">
      <div className="flex flex-col items-center gap-6">
        <div className="w-16 h-px bg-white animate-pulse"></div>
        <p className="text-[10px] font-black uppercase tracking-[0.8em] opacity-50">Synchronizing Ledger</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30">
      <Navbar />
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-32">
        <header className="mb-24 flex flex-col gap-4">
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase leading-[0.8]">
            ELECTION <span className="text-white/10">RESULTS</span>
          </h1>
          <div className="flex items-center gap-6">
            <div className="h-px w-20 bg-purple-500"></div>
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40">Real-time Blockchain Verification</p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/10 border border-white/10 mb-32">
          {/* President Result */}
          <div className="bg-black p-12">
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-purple-500 mb-12">Presidential Race</h2>
            <div className="space-y-12">
              {presidents.map((c) => (
                <div key={c.id.toString()} className="group">
                  <div className="flex justify-between items-end mb-4">
                    <span className="text-3xl font-black uppercase tracking-tighter leading-none">{c.name}</span>
                    <span className="text-xl font-black tabular-nums">{c.voteCount.toString()}</span>
                  </div>
                  <div className="w-full bg-white/5 h-1 overflow-hidden">
                    <div
                      className="bg-white h-full transition-all duration-1000 group-hover:bg-purple-500"
                      style={{ width: `${presidents.length > 0 ? (Number(c.voteCount) / Math.max(...presidents.map(p => Number(p.voteCount)), 1)) * 100 : 0}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Secretary Result */}
          <div className="bg-black p-12">
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-purple-500 mb-12">Secretary Race</h2>
            <div className="space-y-12">
              {secretaries.map((c) => (
                <div key={c.id.toString()} className="group">
                  <div className="flex justify-between items-end mb-4">
                    <span className="text-3xl font-black uppercase tracking-tighter leading-none">{c.name}</span>
                    <span className="text-xl font-black tabular-nums">{c.voteCount.toString()}</span>
                  </div>
                  <div className="w-full bg-white/5 h-1 overflow-hidden">
                    <div
                      className="bg-white h-full transition-all duration-1000 group-hover:bg-purple-500"
                      style={{ width: `${secretaries.length > 0 ? (Number(c.voteCount) / Math.max(...secretaries.map(s => Number(s.voteCount)), 1)) * 100 : 0}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Members Result */}
        <div className="border-t border-white/10 pt-20">
          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-purple-500 mb-16 text-center">General Members Leaderboard</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
            {members.sort((a, b) => Number(b.voteCount) - Number(a.voteCount)).map((c, index) => (
              <div key={c.id.toString()} className="bg-black p-8 flex items-center justify-between group hover:bg-white/[0.02] transition-colors">
                <div className="flex items-center gap-6">
                  <span className="text-4xl font-black text-white/10 group-hover:text-purple-500/20 transition-colors">{(index + 1).toString().padStart(2, '0')}</span>
                  <div>
                    <p className="text-xl font-black uppercase tracking-tight">{c.name}</p>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-white/30">{c.isFemale ? "Female Quota" : "General"}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black tabular-nums">{c.voteCount.toString()}</span>
                  <p className="text-[8px] font-black uppercase tracking-widest text-white/20 leading-none">Votes</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
