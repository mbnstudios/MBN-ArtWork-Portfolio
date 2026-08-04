import { Link } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import {
  ChevronDown,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { LanguageContext } from "../context/LanguageContext";
import {
  supabase,
  BUCKET_NAME,
  folderMapping,
} from "../services/supabase";

export default function Home() {
  const { t } = useContext(LanguageContext);

  const [loadingCover, setLoadingCover] = useState(true);

  const heroImage =
    "https://mwcyrumikxvebxquwwgn.supabase.co/storage/v1/object/public/portfolio-images/High%20End%20Edit/2/IMG_1310%20copy_1.jpg";

  const [categoryImages, setCategoryImages] = useState({
    basic: null,
    highend: null,
    beforeafter: null,
  });

  useEffect(() => {
    loadCoverImages();
  }, []);

  async function loadCoverImages() {
    const covers = {};

    for (const key of Object.keys(folderMapping)) {
      try {
        const folder = folderMapping[key];

        if (key === "beforeafter") {
          const { data: files } = await supabase.storage
            .from(BUCKET_NAME)
            .list(folder);

          const image = files?.find((file) =>
            /\.(jpg|jpeg|png|webp)$/i.test(file.name)
          );

          if (image) {
            const { data } = supabase.storage
              .from(BUCKET_NAME)
              .getPublicUrl(`${folder}/${image.name}`);

            covers[key] = data.publicUrl;
          }

          continue;
        }

        const { data: albums } = await supabase.storage
          .from(BUCKET_NAME)
          .list(folder);

        if (!albums) continue;

        for (const album of albums) {
          const { data: images } = await supabase.storage
            .from(BUCKET_NAME)
            .list(`${folder}/${album.name}`);

          if (!images) continue;

          const firstImage = images.find((img) =>
            /\.(jpg|jpeg|png|webp)$/i.test(img.name)
          );

          if (!firstImage) continue;

          const { data } = supabase.storage
            .from(BUCKET_NAME)
            .getPublicUrl(
              `${folder}/${album.name}/${firstImage.name}`
            );

          covers[key] = data.publicUrl;
          break;
        }
      } catch (error) {
        console.error(error);
      }
    }

    setCategoryImages(covers);
    setLoadingCover(false);
  }

  const cards = [
    {
      id: "basic",
      title: t.categories.basic,
      image: categoryImages.basic,
    },
    {
      id: "highend",
      title: t.categories.highend,
      image: categoryImages.highend,
    },
    {
      id: "beforeafter",
      title: t.categories.beforeafter,
      image: categoryImages.beforeafter,
    },
  ];

  return (
    <div className="bg-black text-white">

      <section
        className="relative min-h-screen pt-24 md:pt-0 flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >

        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center py-10 md:py-0">

          <p className="uppercase tracking-[6px] md:tracking-[12px] text-blue-400 font-bold text-sm md:text-base">
            PROFESSIONAL PHOTO EDITOR
          </p>

          <h1 className="mt-6 md:mt-8 text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black leading-none">
            MBN ArtWork
          </h1>

          <h2
            className="mt-4 md:mt-5 text-2xl sm:text-3xl md:text-5xl italic font-light"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
            }}
          >
            Mina Barsoum
          </h2>

          <div className="w-28 h-1 rounded-full bg-blue-500 mx-auto mt-8" />

          <p className="mt-8 text-base md:text-xl text-zinc-300 leading-8 md:leading-10 max-w-4xl mx-auto px-2">
            Professional Photo Editing Portfolio specialized in
            High-End Retouching, Beauty Editing,
            Commercial Editing and Before & After.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-12">

            <button
              onClick={() => {
                document
                  .getElementById("portfolio")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  });
              }}
              className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 duration-300 font-bold text-base md:text-lg"
            >
              Explore Portfolio
            </button>

            <Link
              to="/about"
              className="px-8 py-4 rounded-full border border-white/20 hover:border-blue-500 hover:bg-blue-500/10 duration-300 font-bold text-base md:text-lg"
            >
              About Me
            </Link>

          </div>

        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown size={42} />
        </div>

      </section>
            <section
        id="portfolio"
        className="max-w-7xl mx-auto px-6 py-24"
      >

        <div className="text-center mb-20">

          <p className="uppercase tracking-[8px] text-blue-400 font-bold">
            MY WORK
          </p>

          <h2 className="text-4xl md:text-5xl font-black mt-5">
            Portfolio Categories
          </h2>

          <p className="text-zinc-400 mt-6 text-base md:text-lg">
            Explore my professional editing collections.
          </p>

        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10">

          {cards.map((card) => (

            <Link
              key={card.id}
              to={`/category/${card.id}`}
              className="group relative overflow-hidden rounded-[32px] bg-zinc-900 border border-zinc-800 hover:border-blue-500 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_60px_rgba(59,130,246,.25)]"
            >

              <div className="relative h-[420px] md:h-[520px] overflow-hidden">

                {loadingCover || !card.image ? (

                  <div className="w-full h-full animate-pulse bg-zinc-800" />

                ) : (

                  <>
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                    <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/15 transition duration-500" />
                  </>

                )}

                <div className="absolute top-6 left-6">

                  <span className="px-4 py-2 rounded-full bg-blue-600/90 backdrop-blur text-sm font-bold">
                    Collection
                  </span>

                </div>

              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8">

                <Sparkles
                  size={34}
                  className="text-blue-400 mb-5"
                />

                <h3 className="text-3xl md:text-4xl font-black">
                  {card.title}
                </h3>

                <p className="mt-4 text-zinc-300 leading-7">
                  Explore professional edited photos inside this collection.
                </p>

                <div className="mt-8 flex items-center justify-between">

                  <span className="text-sm uppercase tracking-[3px] text-zinc-400">
                    View Collection
                  </span>

                  <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center group-hover:translate-x-2 transition duration-300">

                    <ArrowRight size={22} />

                  </div>

                </div>

              </div>

            </Link>

          ))}

        </div>

      </section>

    </div>
  );
}