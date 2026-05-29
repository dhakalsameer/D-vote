import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const links = [
    { name: "Home", path: "/" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Vote", path: "/vote" },
    { name: "Results", path: "/results" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-8 bg-black/50 backdrop-blur-md">
      <Link to="/" className="flex items-center gap-3 group">
        <div className="w-2 h-8 bg-purple-500 group-hover:h-10 transition-all duration-300"></div>
        <h1 className="text-xl font-black tracking-tighter uppercase">VOTE-IT</h1>
      </Link>

      <div className="flex gap-4 md:gap-10">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`text-[10px] md:text-xs font-black uppercase tracking-[0.2em] transition-all duration-300 hover:text-purple-400 ${
              location.pathname === link.path ? "text-purple-500" : "text-white/40"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;