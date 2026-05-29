import Navbar from "../components/Navbar";
import { connectWallet } from "../services/connectWallet";
import heroImg from "../assets/hero.png";

const Home = () => {

  const handleConnect = async () => {
    const wallet = await connectWallet();
    console.log(wallet);
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30">
      <Navbar />

      <main className="relative flex items-center justify-center min-h-screen px-6 overflow-hidden">
        {/* Subtle Ambient Light */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full"></div>

        <div className="relative z-10 max-w-4xl w-full flex flex-col items-center">
          {/* Minimal Logo */}
          <div className="mb-12 transition-transform duration-700 hover:rotate-6">
            <img 
              src={heroImg} 
              alt="Logo" 
              className="w-24 md:w-32 h-auto grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all"
            />
          </div>

          <div className="text-center space-y-6">
            <h1 className="text-5xl md:text-8xl font-black tracking-tight leading-[0.9] uppercase animate-fade-in">
              VOTE <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">IT</span>
            </h1>
            
            <p className="max-w-xl mx-auto text-base md:text-lg text-white/50 font-medium leading-relaxed tracking-wide px-4">
              A minimalist, decentralized voting platform powered by Gandaki University IT Club. 
              Transparent. Immutable. Secure.
            </p>

            <div className="pt-10">
              <button
                onClick={handleConnect}
                className="group relative inline-flex items-center justify-center px-10 py-4 font-bold text-black bg-white rounded-full transition-all duration-300 hover:bg-purple-500 hover:text-white hover:scale-105 active:scale-95"
              >
                <span>Connect Wallet</span>
                <svg className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Minimal Footer Info */}
        <div className="absolute bottom-8 left-0 w-full flex justify-between px-8 text-[10px] uppercase tracking-[0.4em] text-white/20 font-bold">
          <span>Decentralized</span>
          <span>© 2024 GU IT CLUB</span>
          <span>Blockchain</span>
        </div>
      </main>
    </div>
  );
};

export default Home;