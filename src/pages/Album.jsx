import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, X } from "lucide-react";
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
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    loadImages();
  }, [catId, albumName]);

  async function loadImages() {
    const folder = folderMapping[catId];

    const { data } = await supabase.storage
      .from(BUCKET_NAME)
      .list(`${folder}/${albumName}`);

    if (!data) return;

    const result = data
      .filter((x) => x.id !== null)
      .map((file) => {
        const { data: url } = supabase.storage
          .from(BUCKET_NAME)
          .getPublicUrl(`${folder}/${albumName}/${file.name}`);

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
        className="flex items-center gap-2 mb-10 text-zinc-400 hover:text-white"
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
        {images.map((img) => (
          <button
            key={img.id}
            onClick={() => setSelected(img.url)}
            className="overflow-hidden rounded-3xl border border-zinc-800 hover:border-blue-500 transition"
          >
            <img
              src={img.url}
              alt=""
              className="w-full h-72 object-cover hover:scale-110 duration-500"
            />
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-6"
          onClick={() => setSelected(null)}
        >
          <button className="absolute top-6 right-6">
            <X size={34} />
          </button>

          <img
            src={selected}
            alt=""
            className="max-w-full max-h-full rounded-2xl"
          />
        </div>
      )}
    </div>
  );
}