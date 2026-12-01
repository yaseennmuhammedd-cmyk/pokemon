import { Heart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const typeColors = {
  fire: "bg-orange-100 text-orange-600",
  water: "bg-blue-100 text-blue-600",
  grass: "bg-green-100 text-green-600",
  electric: "bg-yellow-100 text-yellow-700",
  bug: "bg-lime-100 text-lime-700",
  normal: "bg-gray-100 text-gray-600",
  poison: "bg-purple-100 text-purple-600",
  ground: "bg-amber-100 text-amber-700",
  fairy: "bg-pink-100 text-pink-600",
  fighting: "bg-red-100 text-red-600",
  psychic: "bg-fuchsia-100 text-fuchsia-600",
  rock: "bg-stone-100 text-stone-600",
  ghost: "bg-indigo-100 text-indigo-600",
  ice: "bg-cyan-100 text-cyan-600",
  dragon: "bg-violet-100 text-violet-600",
  flying: "bg-sky-100 text-sky-600",
  dark: "bg-slate-200 text-slate-700",
  steel: "bg-slate-100 text-slate-600",
};

export default function PokemonCard({
  pokemon,
  favorite,
  toggleFavorite,
}) {
  const image =
    pokemon.sprites?.other?.["official-artwork"]?.front_default ||
    pokemon.sprites?.front_default;

  return (
    <div className="group relative flex min-h-52 items-center gap-3 rounded-3xl border border-orange-100 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <button
        onClick={() => toggleFavorite(pokemon.id)}
        className="absolute right-4 top-4 z-10 rounded-full bg-orange-50 p-2 transition hover:bg-red-50"
        aria-label="Toggle favorite"
      >
        <Heart
          size={19}
          className={
            favorite
              ? "fill-red-500 text-red-500"
              : "text-slate-400"
          }
        />
      </button>

      <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-2xl bg-orange-50">
        <img
          src={image}
          alt={pokemon.name}
          className="h-28 w-28 object-contain transition duration-300 group-hover:scale-110"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold text-slate-400">
          #{String(pokemon.id).padStart(3, "0")}
        </p>

        <h3 className="mt-1 truncate text-lg font-black capitalize text-slate-900">
          {pokemon.name}
        </h3>

        <div className="mt-3 flex flex-wrap gap-2">
          {pokemon.types.map((item) => (
            <span
              key={item.type.name}
              className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                typeColors[item.type.name] ||
                "bg-gray-100 text-gray-600"
              }`}
            >
              {item.type.name}
            </span>
          ))}
        </div>

        <Link
          to={`/pokemon/${pokemon.name}`}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-red-400 px-4 py-2 text-xs font-bold text-red-500 transition hover:bg-red-500 hover:text-white"
        >
          View Details <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}