import { Link, useLocation } from "react-router-dom";
import { connectWallet } from "../services/connectWallet";

const Navbar = () => {
  const location = useLocation();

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
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 flex justify-between items-center px-8 py-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl">
      <Link to="/" className="flex items-center gap-2 group">
        <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-xl font-black tracking-tight text-white uppercase">VOTE<span className="text-purple-500">·</span>IT</h1>
      </Link>

      <div className="hidden md:flex gap-8">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`text-sm font-semibold transition-all duration-300 hover:text-purple-400 ${
              location.pathname === link.path ? "text-purple-500 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-purple-500" : "text-white/60"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      <button
        onClick={handleConnect}
        className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl font-bold text-sm hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(147,51,234,0.3)]"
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