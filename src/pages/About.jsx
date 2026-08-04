import { useContext, useEffect } from "react";
import {
  Globe,
  Phone,
  ExternalLink,
  BadgeCheck,
  PenTool,
} from "lucide-react";
import { LanguageContext } from "../context/LanguageContext";

export default function About() {
  const { lang } = useContext(LanguageContext);

  useEffect(() => {
    if (!document.getElementById("cormorant-font")) {
      const link = document.createElement("link");
      link.id = "cormorant-font";
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&display=swap";

      document.head.appendChild(link);
    }
  }, []);

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="min-h-screen bg-black text-white"
    >
      <div
        className="h-[260px] bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url(https://mwcyrumikxvebxquwwgn.supabase.co/storage/v1/object/public/portfolio-images/profile.png)",
        }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      </div>

      <div className="max-w-5xl mx-auto px-6 -mt-28 relative z-10">

        <div className="rounded-[35px] bg-zinc-900 border border-zinc-800 shadow-2xl overflow-hidden">

          <div className="p-10">

            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">

              <img
                src="https://mwcyrumikxvebxquwwgn.supabase.co/storage/v1/object/public/portfolio-images/profile.png"
                alt="Mina Barsoum"
                className="w-44 h-44 rounded-full border-4 border-blue-500 object-cover shadow-2xl"
              />

              <div className="flex-1">

                <div className="inline-flex items-center gap-2 rounded-full border border-blue-600 bg-blue-500/10 px-4 py-2 text-blue-400 text-sm font-semibold">
                  <BadgeCheck size={16} />
                  Professional Photo Editor
                </div>

                <h1
                  className="mt-6 text-6xl md:text-7xl text-white"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 700,
                    letterSpacing: "2px",
                  }}
                >
                  Mina Barsoum
                </h1>

                <p className="mt-5 text-zinc-400 text-xl">
                  Welcome to MBN ArtWork.
                </p>

              </div>

            </div>

            <div className="mt-16 max-w-3xl mx-auto">

              <div className="rounded-3xl bg-zinc-800/40 border border-zinc-700 p-8">

                <div className="flex items-center gap-3 mb-8">

                  <PenTool
                    size={24}
                    className="text-cyan-400"
                  />

                  <h2 className="text-3xl font-black">
                    Skills
                  </h2>

                </div>

                <div className="flex flex-wrap gap-4">

                  <span className="rounded-full border border-blue-700 bg-blue-500/10 px-5 py-3 text-blue-300">
                    Adobe Photoshop
                  </span>

                  <span className="rounded-full border border-blue-700 bg-blue-500/10 px-5 py-3 text-blue-300">
                    Adobe Lightroom
                  </span>

                  <span className="rounded-full border border-blue-700 bg-blue-500/10 px-5 py-3 text-blue-300">
                    Beauty Retouch
                  </span>

                  <span className="rounded-full border border-blue-700 bg-blue-500/10 px-5 py-3 text-blue-300">
                    Skin Retouch
                  </span>

                  <span className="rounded-full border border-blue-700 bg-blue-500/10 px-5 py-3 text-blue-300">
                    Color Correction
                  </span>

                  <span className="rounded-full border border-blue-700 bg-blue-500/10 px-5 py-3 text-blue-300">
                    Photo Manipulation
                  </span>

                </div>

              </div>
                            <div className="grid md:grid-cols-2 gap-5 mt-10">

                <a
                  href="https://www.facebook.com/mano.barsoum"
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-3xl p-6 bg-gradient-to-r from-[#1877F2] to-[#0A58CA] hover:scale-[1.03] duration-300 flex items-center gap-5"
                >
                  <Globe size={28} />

                  <div className="flex-1">
                    <h3 className="font-black text-xl">
                      Mina Barsoum  Profile
                    </h3>

                    <p className="text-white/80">
                      Facebook Profile
                    </p>
                  </div>

                  <ExternalLink
                    size={20}
                    className="group-hover:translate-x-1 duration-300"
                  />
                </a>

                <a
                  href="https://www.facebook.com/mbn.artworkk/"
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-3xl p-6 bg-gradient-to-r from-[#1877F2] to-[#0A58CA] hover:scale-[1.03] duration-300 flex items-center gap-5"
                >
                  <Globe size={28} />

                  <div className="flex-1">
                    <h3 className="font-black text-xl">
                      MBN ArtWork
                    </h3>

                    <p className="text-white/80">
                      Facebook Page
                    </p>
                  </div>

                  <ExternalLink
                    size={20}
                    className="group-hover:translate-x-1 duration-300"
                  />
                </a>

                <a
                  href="https://wa.me/201008974904"
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-3xl p-6 bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:scale-[1.03] duration-300 flex items-center gap-5"
                >
                  <Phone size={28} />

                  <div className="flex-1">
                    <h3 className="font-black text-xl">
                      WhatsApp
                    </h3>

                    <p className="text-white/80">
                      Contact Me
                    </p>
                  </div>

                  <ExternalLink
                    size={20}
                    className="group-hover:translate-x-1 duration-300"
                  />
                </a>

                <a
                  href="https://www.instagram.com/mbn.artwork/"
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-3xl p-6 bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:scale-[1.03] duration-300 flex items-center gap-5"
                >
                  <Globe size={28} />

                  <div className="flex-1">
                    <h3 className="font-black text-xl">
                      Instagram
                    </h3>

                    <p className="text-white/80">
                      Follow Me
                    </p>
                  </div>

                  <ExternalLink
                    size={20}
                    className="group-hover:translate-x-1 duration-300"
                  />
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}