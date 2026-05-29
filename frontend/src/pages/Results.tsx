import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { getVotingContract } from "../contracts/votingContract";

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
    <div className="min-h-screen bg-[#030014] flex items-center justify-center text-white">
      <div className="flex flex-col items-center gap-6">
        <div className="w-16 h-1 border-t-2 border-purple-500 animate-spin rounded-full"></div>
        <p className="text-[10px] font-black uppercase tracking-[0.8em] text-purple-400 animate-pulse">Synchronizing Ledger</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#030014] text-white overflow-x-hidden">
      <Navbar />
      
      <main className="relative pt-40 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Background Glows */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/10 blur-[150px] rounded-full -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full -z-10"></div>

        <header className="mb-24 space-y-6 animate-fade-in text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
            <span className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></span>
            <span className="text-xs font-bold tracking-widest uppercase text-cyan-400">Live Blockchain Results</span>
          </div>
          <h1 className="text-6xl md:text-9xl font-black leading-[0.8] tracking-tight">
            THE <span className="text-gradient">OUTCOME</span>
          </h1>
          <p className="text-lg text-white/50 max-w-2xl font-medium pt-4">
            Real-time verification of the democratic process. Every vote shown below has been validated and recorded on the immutable ledger.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-32">
          {/* President Result */}
          <section className="glass-card p-10 group hover:border-purple-500/30 transition-all">
            <div className="flex items-center gap-4 mb-12">
               <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center text-purple-400">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
               </div>
               <h2 className="text-2xl font-black uppercase tracking-tight">Presidential Race</h2>
            </div>
            <div className="space-y-10">
              {presidents.map((c) => {
                const maxVotes = Math.max(...presidents.map(p => Number(p.voteCount)), 1);
                const percentage = (Number(c.voteCount) / maxVotes) * 100;
                return (
                  <div key={c.id.toString()} className="relative">
                    <div className="flex justify-between items-end mb-3">
                      <span className="text-xl font-bold uppercase tracking-tight">{c.name}</span>
                      <div className="text-right">
                         <span className="text-2xl font-black tabular-nums text-purple-400">{c.voteCount.toString()}</span>
                         <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest block leading-none">Votes</span>
                      </div>
                    </div>
                    <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-purple-600 to-blue-500 h-full transition-all duration-1000 shadow-[0_0_15px_rgba(147,51,234,0.5)]"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Secretary Result */}
          <section className="glass-card p-10 group hover:border-blue-500/30 transition-all">
            <div className="flex items-center gap-4 mb-12">
               <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-400">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
               </div>
               <h2 className="text-2xl font-black uppercase tracking-tight">Secretary Race</h2>
            </div>
            <div className="space-y-10">
              {secretaries.map((c) => {
                const maxVotes = Math.max(...secretaries.map(s => Number(s.voteCount)), 1);
                const percentage = (Number(c.voteCount) / maxVotes) * 100;
                return (
                  <div key={c.id.toString()} className="relative">
                    <div className="flex justify-between items-end mb-3">
                      <span className="text-xl font-bold uppercase tracking-tight">{c.name}</span>
                      <div className="text-right">
                         <span className="text-2xl font-black tabular-nums text-blue-400">{c.voteCount.toString()}</span>
                         <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest block leading-none">Votes</span>
                      </div>
                    </div>
                    <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-blue-600 to-cyan-500 h-full transition-all duration-1000 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Members Leaderboard */}
        <section className="glass-card p-10">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16 border-b border-white/10 pb-10">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center text-cyan-400">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
               </div>
               <h2 className="text-3xl font-black uppercase tracking-tight">General Members Leaderboard</h2>
            </div>
            <div className="flex gap-4">
               <div className="px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-lg text-purple-400 text-[10px] font-bold uppercase tracking-widest">
                  7 Seats Total
               </div>
               <div className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-lg text-blue-400 text-[10px] font-bold uppercase tracking-widest">
                  2 female quota
               </div>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.sort((a, b) => Number(b.voteCount) - Number(a.voteCount)).map((c, index) => (
              <div key={c.id.toString()} className="glass-card p-6 flex items-center justify-between group glass-card-hover border-white/5">
                <div className="flex items-center gap-6">
                  <span className={`text-4xl font-black italic transition-colors ${index < 7 ? "text-purple-500/40" : "text-white/5"}`}>{(index + 1).toString().padStart(2, '0')}</span>
                  <div>
                    <p className="text-xl font-black uppercase tracking-tight">{c.name}</p>
                    <div className="flex items-center gap-2 pt-1">
                      <span className={`w-1.5 h-1.5 rounded-full ${c.isFemale ? "bg-purple-500" : "bg-blue-500"}`}></span>
                      <p className="text-[9px] font-bold uppercase tracking-widest text-white/30">{c.isFemale ? "Female Candidate" : "General Candidate"}</p>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-black tabular-nums text-gradient">{c.voteCount.toString()}</span>
                  <p className="text-[8px] font-black uppercase tracking-widest text-white/20 leading-none">Verified Votes</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-20 border-t border-white/5 py-12 px-6 md:px-12 text-center">
         <p className="text-xs font-bold uppercase tracking-widest text-white/20">© 2026 GU IT Club • Immutable Ledger Verification v1.0.4</p>
      </footer>
    </div>
  );
};

export default Results;