import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";
import { ethers } from "ethers";
import { getVotingContract } from "../contracts/votingContract";
import toast from "react-hot-toast";

interface Candidate {
  id: number;
  name: string;
  position: string;
  gender: string;
}

const Admin = () => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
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

  const syncCandidates = async () => {
    try {
      setLoading(true);
      const provider = new ethers.BrowserProvider((window as any).ethereum);
      const signer = await provider.getSigner();
      const contract = getVotingContract(signer);

      for (const c of candidates) {
        try {
          toast.loading(`Syncing ${c.name}...`, { id: "sync" });
          const tx = await contract.addCandidate(
            c.id,
            c.name,
            c.position,
            c.gender.toLowerCase() === "female"
          );
          await tx.wait();
        } catch (err) {
          console.error(`Failed to sync ${c.name}`, err);
        }
      }
      toast.success("Sync complete", { id: "sync" });
    } catch (error: any) {
      toast.error(error.reason || "Sync failed", { id: "sync" });
    } finally {
      setLoading(false);
    }
  };

  const startElection = async () => {
    try {
      const provider = new ethers.BrowserProvider((window as any).ethereum);
      const signer = await provider.getSigner();
      const contract = getVotingContract(signer);
      const tx = await contract.startElection();
      await tx.wait();
      toast.success("Election live");
    } catch (error: any) {
      toast.error(error.reason || "Start failed");
    }
  };

  const endElection = async () => {
    try {
      const provider = new ethers.BrowserProvider((window as any).ethereum);
      const signer = await provider.getSigner();
      const contract = getVotingContract(signer);
      const tx = await contract.endElection();
      await tx.wait();
      toast.success("Election closed");
    } catch (error: any) {
      toast.error(error.reason || "End failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30">
      <Navbar />
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-32">
        <header className="mb-24 flex flex-col gap-4">
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase leading-[0.8]">
            CONTROL <span className="text-white/10">CENTER</span>
          </h1>
          <div className="flex items-center gap-6">
            <div className="h-px w-20 bg-purple-500"></div>
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40">Administrative Protocol</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10 mb-24">
          <button onClick={syncCandidates} disabled={loading} className="group bg-black p-12 text-left hover:bg-white/[0.03] transition-colors">
            <span className="text-[10px] font-black uppercase tracking-widest text-purple-500 mb-6 block">01 / Sync</span>
            <h2 className="text-3xl font-black uppercase tracking-tighter leading-none mb-4 group-hover:translate-x-2 transition-transform">Initialize Ledger</h2>
            <p className="text-xs text-white/30 font-bold uppercase tracking-widest">Push candidates to blockchain</p>
          </button>
          
          <button onClick={startElection} className="group bg-black p-12 text-left hover:bg-white/[0.03] transition-colors border-x border-white/10">
            <span className="text-[10px] font-black uppercase tracking-widest text-green-500 mb-6 block">02 / Live</span>
            <h2 className="text-3xl font-black uppercase tracking-tighter leading-none mb-4 group-hover:translate-x-2 transition-transform">Open Polls</h2>
            <p className="text-xs text-white/30 font-bold uppercase tracking-widest">Enable voter interaction</p>
          </button>

          <button onClick={endElection} className="group bg-black p-12 text-left hover:bg-white/[0.03] transition-colors">
            <span className="text-[10px] font-black uppercase tracking-widest text-red-500 mb-6 block">03 / Close</span>
            <h2 className="text-3xl font-black uppercase tracking-tighter leading-none mb-4 group-hover:translate-x-2 transition-transform">Freeze Voting</h2>
            <p className="text-xs text-white/30 font-bold uppercase tracking-widest">Finalize and verify results</p>
          </button>
        </div>

        <div className="border border-white/10 bg-white/[0.01]">
          <div className="p-8 border-b border-white/10 flex justify-between items-center">
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Candidate Registry</h3>
            <span className="text-[10px] font-black uppercase tracking-widest text-purple-500">{candidates.length} Registered</span>
          </div>
          <table className="w-full text-left">
            <tbody className="divide-y divide-white/10">
              {candidates.map((c) => (
                <tr key={c.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-8 py-8 text-[10px] font-black text-white/20 italic">#{c.id.toString().padStart(2, '0')}</td>
                  <td className="px-8 py-8 font-black uppercase tracking-tight text-xl">{c.name}</td>
                  <td className="px-8 py-8 text-[10px] font-black uppercase tracking-[0.2em] text-purple-400">{c.position}</td>
                  <td className="px-8 py-8 text-[10px] font-black uppercase tracking-[0.2em] text-white/40">{c.gender}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Admin;
