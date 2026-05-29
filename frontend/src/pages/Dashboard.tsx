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
    <div className="min-h-screen bg-[#030014] text-white overflow-x-hidden">
      <Navbar />

      <main className="relative pt-40 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Background Glows */}
        <div className="absolute top-20 left-0 w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full -z-10"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full -z-10"></div>

        <header className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-12 animate-fade-in">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full">
              <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
              <span className="text-xs font-bold tracking-widest uppercase text-purple-400">Registered Candidates</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tight">
              THE <span className="text-gradient">CONTENDERS</span>
            </h1>
            <p className="text-lg text-white/50 max-w-xl font-medium">
              Explore the profile of candidates running for the IT Club Elections 2026. 
              Review their experience and vision before casting your secure vote.
            </p>
          </div>
          
          <div className="glass-card p-8 flex flex-col items-center justify-center min-w-[200px] group hover:border-purple-500/30 transition-all">
            <span className="text-6xl font-black text-gradient group-hover:scale-110 transition-transform">{candidates.length}</span>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 pt-2">Total Candidates</span>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {candidates.map((candidate) => (
            <CandidateCard
              key={candidate.id}
              candidate={candidate}
              isSelected={false}
              onSelect={() => {}}
            />
          ))}
        </div>

        {candidates.length === 0 && (
          <div className="py-40 text-center glass-card border-dashed">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
               <svg className="w-10 h-10 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
               </svg>
            </div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-white/20">
              No candidates registered for this cycle
            </p>
          </div>
        )}
      </main>

      <footer className="mt-20 border-t border-white/5 py-12 px-6 md:px-12 text-center">
         <p className="text-xs font-bold uppercase tracking-widest text-white/20">© 2026 GU IT Club • Powered by Blockchain Technology</p>
      </footer>
    </div>
  );
};

export default Dashboard;