import Navbar from "../components/Navbar";
import CandidateCard from "../components/CandidateCard";
import axios from "axios";
import { useEffect, useState } from "react";

import type { Candidate } from "../types/candidate";

const Dashboard = () => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/candidates/"
      );
      setCandidates(response.data);
    } catch (error) {
      console.error("Error fetching candidates:", error);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30">
      <Navbar />

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-32">
        <header className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-12">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">
              The <span className="text-white/20">Candidates</span>
            </h1>
            <p className="text-xs font-black uppercase tracking-[0.4em] text-purple-500">2024 Election Cycle</p>
          </div>
          <div className="text-right">
            <span className="text-5xl font-black tabular-nums">{candidates.length}</span>
            <span className="block text-[10px] font-black uppercase tracking-widest text-white/40">Total Registered</span>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[2px] bg-white/10 border border-white/10">
          {candidates.map((candidate) => (
            <CandidateCard
              key={candidate.id}
              candidate={candidate}
              isSelected={false}
              onSelect={() => {}}
            />
          ))}
        </div>
...
        {candidates.length === 0 && (
          <div className="py-40 text-center">
            <p className="text-xs font-black uppercase tracking-[0.5em] text-white/20">
              No candidates found
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
