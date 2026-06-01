import { Link, useLocation } from "react-router-dom";
import { connectWallet } from "../services/connectWallet";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const handleConnect = async () => {
    const wallet = await connectWallet();
    console.log(wallet);
  };

  const links = [
    { name: "Home", path: "/" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Vote", path: "/vote" },
    { name: "Results", path: "/results" },
    { name: "About", path: "/about" },
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 flex justify-between items-center px-8 py-4 bg-white/5 dark:bg-black/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl transition-all duration-300">
      <Link to="/" className="flex items-center gap-3 group">
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition-opacity"></div>
          <div className="relative w-10 h-10 bg-white dark:bg-black border border-white/10 rounded-xl flex items-center justify-center shadow-2xl group-hover:border-purple-500/50 transition-colors">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L3 7V17L12 22L21 17V7L12 2Z" stroke="url(#logo-grad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="12" r="2" fill="url(#logo-grad)" />
              <path d="M7 9L12 12L17 9" stroke={theme === 'dark' ? 'white' : 'black'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <defs>
                <linearGradient id="logo-grad" x1="3" y1="2" x2="21" y2="22" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#A855F7" />
                  <stop offset="1" stopColor="#3B82F6" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-black tracking-tighter leading-none">VOTE<span className="text-purple-500">IT</span></span>
          <span className="text-[10px] font-bold tracking-[0.2em] opacity-40 uppercase">Gandaki University</span>
        </div>
      </Link>

      <div className="hidden md:flex gap-8 items-center">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`text-sm font-semibold transition-all duration-300 hover:text-purple-400 ${
              location.pathname === link.path ? "text-purple-500 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-purple-500" : "opacity-60"
            }`}
          >
            {link.name}
          </Link>
        ))}
        
        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all"
          aria-label="Toggle Theme"
        >
          {theme === "dark" ? (
            <svg className="w-5 h-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>
      </div>

      <button
        onClick={handleConnect}
        className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-bold text-sm hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(147,51,234,0.3)]"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 11V9a2 2 0 00-2-2m2 4v4a2 2 0 104 0v-1m-4-3H9m2 0h4m6 1v4a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2h2m2 4h.01" />
        </svg>
        <span>Connect Wallet</span>
      </button>
    </nav>
  );
};

export default Navbar;