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

  const isHome = location.pathname === "/";
  return (
  <header
    className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled
        ? "bg-black/75 backdrop-blur-2xl border-b border-white/10 shadow-2xl"
        : isHome
        ? "bg-transparent"
        : "bg-black/70 backdrop-blur-xl border-b border-white/10"
    }`}
  >
    <div className="max-w-7xl mx-auto h-16 md:h-20 px-4 md:px-8 flex items-center justify-between">

      {/* Logo */}
      <Link
        to="/"
        className="group flex items-center"
      >
        <img
          src="https://mwcyrumikxvebxquwwgn.supabase.co/storage/v1/object/public/portfolio-images/MBN%20LOGO.png"
          alt="MBN ArtWork"
          className="h-11 md:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      {/* Desktop Menu */}
      <nav className="hidden md:flex items-center gap-10">

        <Link
          to="/"
          className={`relative text-sm font-semibold transition ${
            active("/")
              ? "text-white"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          {lang === "ar" ? "الرئيسية" : "Home"}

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
          {lang === "ar" ? "نبذة" : "About"}

          {active("/about") && (
            <span className="absolute -bottom-2 left-0 w-full h-0.5 rounded-full bg-blue-500"></span>
          )}
        </Link>

      </nav>

      {/* Right Buttons */}
      <div className="flex items-center gap-2 md:gap-3">

        <button
          onClick={toggleLanguage}
          className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl px-3 md:px-4 py-2 hover:border-blue-500 hover:bg-blue-500/10 duration-300"
        >
          <Globe
            size={18}
            className="group-hover:rotate-180 duration-500"
          />

          <span className="font-bold text-xs md:text-sm">
            {lang === "en" ? "AR" : "EN"}
          </span>
        </button>

        <Link
          to="/about"
          className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-4 md:px-6 py-2 text-sm font-semibold hover:scale-105 hover:shadow-xl hover:shadow-blue-500/30 duration-300"
        >
          {lang === "ar" ? "تواصل" : "Contact"}
        </Link>

      </div>

    </div>
  </header>
);
}