import Navbar from "../components/Navbar";
import { connectWallet } from "../services/connectWallet";

const Home = () => {
  const handleConnect = async () => {
    const wallet = await connectWallet();
    console.log(wallet);
  };

  return (
    <div className="min-h-screen bg-[#030014] text-white overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <main className="relative pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Background Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/20 blur-[120px] rounded-full -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full -z-10"></div>

        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full">
              <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
              <span className="text-xs font-bold tracking-widest uppercase text-purple-400">IT Club Elections</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-tight tracking-tight">
              Your Vote. <br />
              Your <span className="text-gradient">Future.</span>
            </h1>

            <p className="text-lg text-white/60 max-w-lg leading-relaxed font-medium">
              VOTE-IT is a decentralized voting platform for the Gandaki University IT Club. 
              Transparent, Secure and Tamper-proof elections built on Blockchain.
            </p>

            <div className="flex flex-wrap gap-4">
              <button onClick={handleConnect} className="btn-primary flex items-center gap-2">
                <span>Connect Wallet</span>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </button>
              <button className="btn-secondary flex items-center gap-2">
                <span>Learn More</span>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>

            <div className="flex flex-wrap gap-8 pt-4">
              {[
                { label: "Secure", color: "text-purple-400", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
                { label: "Decentralized", color: "text-blue-400", icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" },
                { label: "Transparent", color: "text-cyan-400", icon: "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" },
                { label: "Immutable", color: "text-yellow-400", icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <svg className={`w-5 h-5 ${item.color}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                  </svg>
                  <span className="text-xs font-bold uppercase tracking-widest text-white/60">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Illustration Placeholder */}
          <div className="relative flex justify-center items-center animate-float">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 blur-[100px] rounded-full"></div>
            <div className="relative w-80 h-80 md:w-96 md:h-96 glass-card border-white/20 flex items-center justify-center p-8">
              <div className="w-full h-full border-2 border-dashed border-white/20 rounded-xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 animate-shimmer"></div>
                {/* 3D Box Mockup */}
                <div className="w-48 h-48 bg-gradient-to-br from-purple-600 to-blue-700 rounded-3xl shadow-2xl relative z-10 flex flex-col items-center justify-center text-center p-4">
                  <svg className="w-20 h-20 text-white mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <span className="text-2xl font-black uppercase tracking-tighter">VOTE</span>
                </div>
                {/* Floating Elements */}
                <div className="absolute top-4 right-4 w-12 h-12 glass-card flex items-center justify-center animate-bounce">
                  <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="absolute bottom-8 left-4 w-16 h-10 glass-card flex items-center justify-center animate-pulse">
                   <div className="flex gap-1">
                      <div className="w-1 h-4 bg-purple-500"></div>
                      <div className="w-1 h-6 bg-blue-500"></div>
                      <div className="w-1 h-3 bg-cyan-500"></div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Announcement Bar */}
        <div className="mt-20 glass-card p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 group hover:border-purple-500/30 transition-all cursor-pointer">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 bg-purple-500/20 rounded-2xl flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold">Election Announcement</h3>
              <p className="text-white/50">IT Club Elections 2026 will start on May 20, 2026. Stay tuned!</p>
            </div>
          </div>
          <button className="flex items-center gap-2 font-bold text-sm uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">
            <span>View Details</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: "Semesters", val: "4", desc: "All semesters can vote", color: "bg-purple-500/20", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" },
            { label: "Positions", val: "15", desc: "Up for election", color: "bg-blue-500/20", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
            { label: "Transparent", val: "100%", desc: "On-chain & verifiable", color: "bg-cyan-500/20", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
            { label: "Per Student", val: "1 Vote", desc: "One wallet, one vote", color: "bg-yellow-500/20", icon: "M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0112 3c1.737 0 3.33.439 4.714 1.214m-1.651 8.557a3 3 0 10-4.863-4.043" },
          ].map((stat, i) => (
            <div key={i} className="glass-card p-8 glass-card-hover group">
              <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} />
                </svg>
              </div>
              <div className="space-y-1">
                <h4 className="text-3xl font-black">{stat.val}</h4>
                <p className="text-sm font-bold text-gradient uppercase tracking-widest">{stat.label}</p>
                <p className="text-xs text-white/40 font-medium pt-2">{stat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-white/5 py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2 opacity-50">
             <div className="w-6 h-6 bg-white/20 rounded-md"></div>
             <span className="text-xs font-bold uppercase tracking-widest">© 2026 GU IT Club. All rights reserved.</span>
          </div>

          <div className="flex gap-6">
            {['github', 'twitter', 'discord', 'instagram'].map(social => (
              <a key={social} href="#" className="w-10 h-10 glass-card flex items-center justify-center hover:bg-white/10 transition-colors">
                <span className="sr-only">{social}</span>
                <div className="w-5 h-5 bg-white/40 rounded-sm"></div>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/30">
            <span>Built with</span>
            <span className="text-red-500">❤️</span>
            <span>for transparency and democracy</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;