import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CircleDot,
  Search,
  ArrowRight,
  LoaderCircle,
  Heart,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";
import Navbar from "../components/Navbar";

const API = "https://pokeapi.co/api/v2/pokemon?limit=151";

const types = [
  "all",
  "fire",
  "water",
  "grass",
  "electric",
  "ground",
  "flying",
  "psychic",
  "dragon",
];

const typeColors = {
  fire: "bg-orange-100 text-orange-600",
  water: "bg-blue-100 text-blue-600",
  grass: "bg-green-100 text-green-600",
  electric: "bg-yellow-100 text-yellow-700",
  ground: "bg-amber-100 text-amber-700",
  flying: "bg-indigo-100 text-indigo-600",
  psychic: "bg-pink-100 text-pink-600",
  dragon: "bg-purple-100 text-purple-600",
  bug: "bg-lime-100 text-lime-700",
  poison: "bg-violet-100 text-violet-600",
  normal: "bg-gray-100 text-gray-600",
  fairy: "bg-pink-100 text-pink-600",
  fighting: "bg-red-100 text-red-600",
  rock: "bg-stone-200 text-stone-700",
  ghost: "bg-purple-100 text-purple-600",
  ice: "bg-cyan-100 text-cyan-700",
  steel: "bg-slate-200 text-slate-700",
};

export default function Home() {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [page, setPage] = useState(1);
  const [favorites, setFavorites] = useState(() =>
    JSON.parse(localStorage.getItem("pokemon-favorites") || "[]")
  );

  const perPage = 12;

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API);

        if (!response.ok) {
          throw new Error("Unable to load Pokémon.");
        }

        const data = await response.json();

        const details = await Promise.all(
          data.results.map(async (item) => {
            const res = await fetch(item.url);
            if (!res.ok) throw new Error("Unable to load Pokémon details.");
            return res.json();
          })
        );

        setPokemon(details);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, []);

  const filteredPokemon = useMemo(() => {
    return pokemon.filter((item) => {
      const matchesSearch = item.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesType =
        selectedType === "all" ||
        item.types.some((type) => type.type.name === selectedType);

      return matchesSearch && matchesType;
    });
  }, [pokemon, search, selectedType]);

  const totalPages = Math.ceil(filteredPokemon.length / perPage);

  const currentPokemon = filteredPokemon.slice(
    (page - 1) * perPage,
    page * perPage
  );

  const toggleFavorite = (id) => {
    const updated = favorites.includes(id)
      ? favorites.filter((item) => item !== id)
      : [...favorites, id];

    setFavorites(updated);
    localStorage.setItem("pokemon-favorites", JSON.stringify(updated));
  };

  const formatId = (id) => `#${String(id).padStart(3, "0")}`;

  return (
    <div className="min-h-screen overflow-hidden bg-[#fffaf1] px-4 pb-16">
      <Navbar />

      {/* HERO */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 py-16 md:grid-cols-2 md:py-24">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-yellow-100 px-4 py-2 text-sm font-bold text-yellow-700">
            <Star size={16} />
            Your Pokémon adventure starts here
          </div>

          <h1 className="text-5xl font-black leading-tight text-slate-900 md:text-7xl">
            Discover the World of{" "}
            <span className="text-red-500">Pokémon</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-500">
            Explore, discover and collect your favorite Pokémon. Find detailed
            information about every Pokémon in one place.
          </p>

          <div className="mt-8 flex max-w-xl items-center rounded-full bg-white p-2 shadow-lg">
            <Search className="ml-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search Pokémon..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="min-w-0 flex-1 bg-transparent px-3 py-3 text-slate-700 outline-none"
            />
            <button
              onClick={() => {
                document
                  .getElementById("explore")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-full bg-red-500 px-6 py-3 font-bold text-white transition hover:bg-red-600"
            >
              Explore
            </button>
          </div>
        </div>

        <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden rounded-[40px] bg-gradient-to-br from-sky-200 via-blue-100 to-green-100 p-8">
          <div className="absolute left-10 top-10 h-24 w-24 rounded-full bg-white/50 blur-2xl" />
          <div className="absolute bottom-0 h-32 w-full rounded-t-[50%] bg-green-300/60" />
          <div className="absolute right-10 top-12 h-16 w-16 rounded-full bg-white/60" />

          <img
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
            alt="Pikachu"
            className="relative z-10 w-64 drop-shadow-2xl transition duration-500 hover:scale-110 md:w-80"
          />

          <img
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png"
            alt="Charmander"
            className="absolute bottom-5 left-4 z-20 w-28 drop-shadow-xl md:w-36"
          />

          <img
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png"
            alt="Squirtle"
            className="absolute bottom-4 right-3 z-20 w-28 drop-shadow-xl md:w-36"
          />
        </div>
      </section>

      {/* EXPLORE */}
      <section id="explore" className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CircleDot className="h-8 w-8 text-red-500" />
            <h2 className="text-3xl font-black text-slate-900">
              Explore Pokémon
            </h2>
          </div>

          <span className="rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-600 shadow-sm">
            Showing {filteredPokemon.length} Pokémon
          </span>
        </div>

        {/* FILTERS */}
        <div className="mb-8 flex flex-wrap gap-3">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => {
                setSelectedType(type);
                setPage(1);
              }}
              className={`rounded-full px-5 py-2.5 text-sm font-bold capitalize transition ${
                selectedType === type
                  ? "bg-red-500 text-white shadow-md"
                  : "bg-white text-slate-600 hover:bg-red-50 hover:text-red-500"
              }`}
            >
              {type === "all" ? "All Types" : type}
            </button>
          ))}
        </div>

        {/* LOADING */}
        {loading && (
          <div className="flex min-h-64 items-center justify-center">
            <LoaderCircle className="h-12 w-12 animate-spin text-red-500" />
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="rounded-2xl bg-red-50 p-8 text-center text-red-600">
            <p className="font-bold">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 rounded-full bg-red-500 px-6 py-2 text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {/* EMPTY */}
        {!loading && !error && currentPokemon.length === 0 && (
          <p className="rounded-2xl bg-white p-10 text-center text-slate-500">
            No Pokémon found.
          </p>
        )}

        {/* CARDS */}
        {!loading && !error && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {currentPokemon.map((item) => (
              <div
                key={item.id}
                className="group relative rounded-3xl border border-orange-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <button
                  onClick={() => toggleFavorite(item.id)}
                  aria-label="Toggle favorite"
                  className="absolute right-5 top-5 z-10 rounded-full bg-orange-50 p-2 transition hover:scale-110"
                >
                  <Heart
                    size={20}
                    className={
                      favorites.includes(item.id)
                        ? "fill-red-500 text-red-500"
                        : "text-slate-400"
                    }
                  />
                </button>

                <div className="mb-4 flex h-48 items-center justify-center rounded-2xl bg-[#fffaf1]">
                  <img
                    src={
                      item.sprites.other?.["official-artwork"]?.front_default ||
                      item.sprites.front_default
                    }
                    alt={item.name}
                    loading="lazy"
                    className="h-40 w-40 object-contain transition duration-300 group-hover:scale-110"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black capitalize text-slate-900">
                    {item.name}
                  </h3>
                  <span className="text-sm font-bold text-slate-400">
                    {formatId(item.id)}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {item.types.map((type) => (
                    <span
                      key={type.type.name}
                      className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                        typeColors[type.type.name] ||
                        "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {type.type.name}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/pokemon/${item.name}`}
                  className="mt-5 flex items-center justify-center gap-2 rounded-full border-2 border-red-500 py-2.5 font-bold text-red-500 transition hover:bg-red-500 hover:text-white"
                >
                  View Details
                  <ArrowRight size={17} />
                </Link>
              </div>
            ))}
          </div>
        )}

        {/* PAGINATION */}
        {!loading && !error && totalPages > 1 && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="flex items-center gap-1 rounded-full bg-white px-4 py-3 font-bold text-slate-600 disabled:opacity-40"
            >
              <ChevronLeft size={18} />
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(
                (number) =>
                  number === 1 ||
                  number === totalPages ||
                  Math.abs(number - page) <= 1
              )
              .map((number, index, array) => (
                <span key={number} className="flex items-center gap-2">
                  {index > 0 && array[index - 1] !== number - 1 && (
                    <span className="px-1 text-slate-400">...</span>
                  )}
                  <button
                    onClick={() => setPage(number)}
                    className={`h-11 w-11 rounded-full font-bold ${
                      page === number
                        ? "bg-red-500 text-white"
                        : "bg-white text-slate-600 hover:bg-red-50"
                    }`}
                  >
                    {number}
                  </button>
                </span>
              ))}

            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="flex items-center gap-1 rounded-full bg-white px-4 py-3 font-bold text-slate-600 disabled:opacity-40"
            >
              Next
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </section>

      <div id="about" className="mt-16 text-center text-sm text-slate-400">
        Made for Pokémon lovers.
      </div>
    </div>
  );
}