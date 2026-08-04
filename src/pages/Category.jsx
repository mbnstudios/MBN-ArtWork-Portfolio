import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { LanguageContext } from "../context/LanguageContext";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import {
  supabase,
  BUCKET_NAME,
  folderMapping,
} from "../services/supabase";

export default function Category() {
  const { catId } = useParams();
  const navigate = useNavigate();
  const { t, lang } = useContext(LanguageContext);

  const [albums, setAlbums] = useState([]);
  const [pairs, setPairs] = useState([]);
  const [loading, setLoading] = useState(true);

  const folder = folderMapping[catId] || catId;

  useEffect(() => {
    loadData();
  }, [catId]);

  async function loadData() {
    setLoading(true);

    try {
      if (catId === "beforeafter") {
        const { data } = await supabase.storage
          .from(BUCKET_NAME)
          .list(folder);

        const map = {};

        data?.forEach((file) => {
          const match = file.name.match(/(.+?)_(before|after)\./i);

          if (!match) return;

          const key = match[1];
          const type = match[2].toLowerCase();

          const { data: url } = supabase.storage
            .from(BUCKET_NAME)
            .getPublicUrl(`${folder}/${file.name}`);

          if (!map[key]) map[key] = {};

          map[key][type] = url.publicUrl;
        });

        setPairs(
          Object.keys(map)
            .map((key) => ({
              id: key,
              ...map[key],
            }))
            .filter((item) => item.before && item.after)
        );
      } else {
        const { data: dirs } = await supabase.storage
          .from(BUCKET_NAME)
          .list(folder);

        const result = [];

        if (dirs) {
          for (const dir of dirs) {
            let cover = "";

            const { data: files } = await supabase.storage
              .from(BUCKET_NAME)
              .list(`${folder}/${dir.name}`);

            const firstImage = files?.find((file) =>
              /\.(jpg|jpeg|png|webp)$/i.test(file.name)
            );

            if (firstImage) {
              const { data: url } = supabase.storage
                .from(BUCKET_NAME)
                .getPublicUrl(
                  `${folder}/${dir.name}/${firstImage.name}`
                );

              cover = url.publicUrl;
            }

            result.push({
              name: dir.name,
              cover,
            });
          }
        }

        setAlbums(result);
      }
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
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
        {t.categories[catId]}
      </h1>

      {loading ? (
        <div className="text-center py-20 text-xl">
          Loading...
        </div>
      ) : catId === "beforeafter" ? (
        <div className="grid lg:grid-cols-2 gap-8">
          {pairs.map((pair) => (
            <BeforeAfterSlider
              key={pair.id}
              before={pair.before}
              after={pair.after}
            />
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {albums.map((album) => (
            <Link
              key={album.name}
              to={`/album/${catId}/${album.name}`}
              className="group overflow-hidden rounded-3xl bg-zinc-900 border border-zinc-800 hover:border-blue-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20 duration-500"
            >
              <div className="overflow-hidden h-72">
                <img
                  src={album.cover}
                  alt={album.name}
                  className="w-full h-full object-cover duration-700 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <h2 className="text-2xl font-bold text-center">
                  {album.name}
                </h2>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}