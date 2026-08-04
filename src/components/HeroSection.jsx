import { Link } from "react-router-dom";
import { Camera, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24">

      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/15 via-transparent to-cyan-500/10" />

      <div className="max-w-7xl mx-auto px-6 relative">

        <div className="max-w-3xl">

          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-blue-400 text-sm font-semibold">
            <Sparkles size={16} />
            Professional Photo Editing
          </div>

          <h1 className="mt-8 text-6xl md:text-8xl font-black leading-none">
            MBN
            <br />
            <span className="text-blue-500">
              ArtWork
            </span>
          </h1>

          <p className="mt-8 text-zinc-400 text-xl leading-9 max-w-2xl">
            High-End Photo Retouching, Wedding Editing,
            Beauty Retouch, Commercial Editing
            and Before & After Showcase.
          </p>

          <div className="flex gap-4 mt-12">

            <a
              href="#portfolio"
              className="rounded-2xl bg-blue-600 px-8 py-4 font-bold hover:bg-blue-500 duration-300"
            >
              View Portfolio
            </a>

            <Link
              to="/about"
              className="rounded-2xl border border-zinc-700 px-8 py-4 font-bold hover:border-blue-500 duration-300"
            >
              About Me
            </Link>

          </div>

        </div>

        <div className="absolute right-0 top-0 hidden lg:flex w-80 h-80 rounded-full bg-blue-600/20 blur-3xl" />

        <Camera
          size={220}
          className="absolute right-20 bottom-0 hidden lg:block text-white/5"
        />

      </div>

    </section>
  );
}