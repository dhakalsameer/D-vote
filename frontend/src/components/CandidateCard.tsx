import type { Candidate } from "../types/candidate";

type CandidateProps = {
  candidate: Candidate;
  isSelected: boolean;
  onSelect: (candidate: Candidate) => void;
};

const CandidateCard = ({
  candidate,
  isSelected,
  onSelect,
}: CandidateProps) => {
  return (
    <div 
      onClick={() => onSelect(candidate)}
      className={`group relative glass-card glass-card-hover overflow-hidden cursor-pointer transition-all duration-500 ${
        isSelected ? "ring-2 ring-purple-500 shadow-[0_0_30px_rgba(147,51,234,0.3)] bg-white/10" : ""
      }`}
    >
      <div className={`aspect-[4/5] overflow-hidden transition-all duration-700 ${
        isSelected ? "grayscale-0" : "grayscale group-hover:grayscale-0"
      }`}>
        <img
          src={`http://127.0.0.1:8000${candidate.image}`}
          alt={candidate.name}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isSelected ? "scale-110" : "group-hover:scale-110"
          }`}
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#030014] via-transparent to-transparent opacity-80"></div>

      <div className="absolute bottom-0 left-0 w-full p-6 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-widest text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">
            {candidate.position}
          </span>
          {isSelected && (
            <div className="flex items-center gap-1.5">
               <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">Selected</span>
               <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse shadow-[0_0_10px_#9333ea]"></div>
            </div>
          )}
        </div>

        <h2 className="text-2xl font-black text-white uppercase tracking-tight leading-none">
          {candidate.name}
        </h2>

        <div className="flex items-center gap-3 pt-1">
          <div className="flex items-center gap-1.5">
            <div className="w-1 h-1 bg-white/40 rounded-full"></div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Batch {candidate.year}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-1 h-1 bg-white/40 rounded-full"></div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">{candidate.gender}</span>
          </div>
        </div>
      </div>

      {/* Hover Shimmer */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
        <div className="absolute inset-0 animate-shimmer"></div>
      </div>
    </div>
  );
};

export default CandidateCard;