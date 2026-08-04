import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { LanguageContext } from "../context/LanguageContext";
import {
  supabase,
  BUCKET_NAME,
  folderMapping,
} from "../services/supabase";

export default function Album() {
  const { catId, albumName } = useParams();
  const navigate = useNavigate();
  const { t, lang } = useContext(LanguageContext);

  const [images, setImages] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  useEffect(() => {
    loadImages();
  }, [catId, albumName]);

  useEffect(() => {
    function handleKey(e) {
      if (selectedIndex === -1) return;

      if (e.key === "Escape") {
        setSelectedIndex(-1);
      }

      if (e.key === "ArrowRight") {
        nextImage();
      }

      if (e.key === "ArrowLeft") {
        prevImage();
      }
    }

    window.addEventListener("keydown", handleKey);

    return () =>
      window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, images]);

  function nextImage() {
    setSelectedIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  }

  function prevImage() {
    setSelectedIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  }

  async function loadImages() {
    const folder = folderMapping[catId];

    const { data } = await supabase.storage
      .from(BUCKET_NAME)
      .list(`${folder}/${albumName}`);

    if (!data) return;

    const result = data
      .filter((file) => file.id !== null)
      .map((file) => {
        const { data: url } = supabase.storage
          .from(BUCKET_NAME)
          .getPublicUrl(
            `${folder}/${albumName}/${file.name}`
          );

        return {
          id: file.name,
          url: url.publicUrl,
        };
      });

    setImages(result);
  }

  return (
  <div
    dir={lang === "ar" ? "rtl" : "ltr"}
    className="max-w-7xl mx-auto px-6 py-10"
  >
    <button
      onClick={() => navigate(-1)}
      className="flex items-center gap-2 mb-10 text-zinc-400 hover:text-white transition"
    >
      <ArrowLeft
        size={20}
        className={lang === "ar" ? "rotate-180" : ""}
      />
      {t.back}
    </button>

    <h1 className="text-4xl font-black mb-10">
      {albumName}
    </h1>

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

      {images.map((img, index) => (

        <button
          key={img.id}
          onClick={() => setSelectedIndex(index)}
          className="overflow-hidden rounded-3xl border border-zinc-800 hover:border-blue-500 transition duration-300"
        >

          <img
            src={img.url}
            alt=""
            className="w-full h-72 object-cover hover:scale-110 duration-500"
          />

        </button>

      ))}

    </div>

    {selectedIndex !== -1 && (

      <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex items-center justify-center">

        <button
          onClick={() => setSelectedIndex(-1)}
          className="absolute top-6 right-6 text-white hover:text-red-400 transition"
        >
          <X size={38} />
        </button>

        <button
          onClick={prevImage}
          className="absolute left-4 md:left-8 w-14 h-14 rounded-full bg-white/10 hover:bg-blue-600 transition flex items-center justify-center"
        >
          <ChevronLeft size={34} />
        </button>

        <img
          src={images[selectedIndex].url}
          alt=""
          className="max-w-[92vw] max-h-[88vh] rounded-2xl object-contain"
        />

        <button
          onClick={nextImage}
          className="absolute right-4 md:right-8 w-14 h-14 rounded-full bg-white/10 hover:bg-blue-600 transition flex items-center justify-center"
        >
          <ChevronRight size={34} />
        </button>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full bg-black/60 border border-white/10 text-white font-semibold">

          {selectedIndex + 1} / {images.length}

        </div>

      </div>

    )}

  </div>
);
}
