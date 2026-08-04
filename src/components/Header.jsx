import { Link, useLocation } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { Globe } from "lucide-react";
import { LanguageContext } from "../context/LanguageContext";

export default function Header() {
  const location = useLocation();
  const { lang, toggleLanguage } = useContext(LanguageContext);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const active = (path) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/75 backdrop-blur-2xl border-b border-white/10 shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto h-20 px-8 flex items-center justify-between">
        
        {/* Logo Section */}
        <Link
          to="/"
          className="group flex items-center"
        >
          <img
            src="https://mwcyrumikxvebxquwwgn.supabase.co/storage/v1/object/public/portfolio-images/MBN%20LOGO.png"
            alt="Mina Barsoum - MBN ArtWork Logo"
            className="h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          <Link
            to="/"
            className={`relative text-sm font-semibold transition ${
              active("/")
                ? "text-white"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Home
            {active("/") && (
              <span className="absolute -bottom-2 left-0 w-full h-0.5 rounded-full bg-blue-500"></span>
            )}
          </Link>

          <Link
            to="/about"
            className={`relative text-sm font-semibold transition ${
              active("/about")
                ? "text-white"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            About
            {active("/about") && (
              <span className="absolute -bottom-2 left-0 w-full h-0.5 rounded-full bg-blue-500"></span>
            )}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleLanguage}
            className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-xl hover:border-blue-500 hover:bg-blue-500/10 duration-300"
          >
            <Globe
              size={18}
              className="group-hover:rotate-180 duration-500"
            />
            <span className="font-bold text-sm">
              {lang === "en" ? "AR" : "EN"}
            </span>
          </button>

          <Link
            to="/about"
            className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-2.5 font-semibold hover:scale-105 hover:shadow-xl hover:shadow-blue-500/30 duration-300"
          >
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}