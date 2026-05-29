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
      className={`group relative transition-all duration-500 overflow-hidden cursor-pointer ${
        isSelected ? "bg-white/[0.08]" : "bg-white/[0.02] hover:bg-white/[0.05]"
      }`}
    >
      <div className={`aspect-[4/5] overflow-hidden transition-all duration-700 ${
        isSelected ? "grayscale-0" : "grayscale group-hover:grayscale-0"
      }`}>
        <img
          src={`http://127.0.0.1:8000${candidate.image}`}
          alt={candidate.name}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isSelected ? "scale-105" : "group-hover:scale-105"
          }`}
        />
      </div>

      <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent transition-opacity duration-500 ${
        isSelected ? "opacity-40" : "opacity-80 group-hover:opacity-40"
      }`}></div>

      <div className={`absolute bottom-0 left-0 w-full p-6 transition-transform duration-500 ${
        isSelected ? "translate-y-0" : "translate-y-2 group-hover:translate-y-0"
      }`}>
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-purple-500">{candidate.position}</span>
            {isSelected && <div className="w-2 h-2 bg-purple-500 animate-pulse"></div>}
          </div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter leading-none">
            {candidate.name}
          </h2>
          <div className="flex gap-3 mt-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Batch {candidate.year}</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">•</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">{candidate.gender}</span>
          </div>
        </div>
      </div>
      
      {/* Selection Border Indicator */}
      <div className={`absolute top-0 right-0 w-[1px] transition-all duration-700 bg-purple-500 ${
        isSelected ? "h-full" : "h-0 group-hover:h-full"
      }`}></div>
      <div className={`absolute bottom-0 left-0 h-[1px] transition-all duration-700 bg-purple-500 ${
        isSelected ? "w-full" : "w-0 group-hover:w-full"
      }`}></div>
    </div>
  );
};

export default CandidateCard;