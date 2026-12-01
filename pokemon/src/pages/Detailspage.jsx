import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, LoaderCircle, Heart } from "lucide-react";

export default function Detailspage() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${name}`
        );

        if (!response.ok) throw new Error("Pokémon not found.");

        const data = await response.json();
        setPokemon(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [name]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fffaf1]">
        <LoaderCircle className="h-12 w-12 animate-spin text-red-500" />
      </div>
    );
  }

  if (error || !pokemon) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#fffaf1]">
        <p className="text-xl font-bold text-red-500">
          {error || "Pokémon not found"}
        </p>
        <Link to="/" className="mt-5 rounded-full bg-red-500 px-6 py-3 text-white">
          Back Home
        </Link>
      </div>
    );
  }

  const artwork =
    pokemon.sprites.other?.["official-artwork"]?.front_default ||
    pokemon.sprites.front_default;

  return (
    <div className="min-h-screen bg-[#fffaf1] px-4 py-8">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-slate-700 shadow-sm transition hover:text-red-500"
        >
          <ArrowLeft size={18} />
          Back to Pokédex
        </Link>

        <div className="mt-8 grid overflow-hidden rounded-[35px] bg-white shadow-xl md:grid-cols-2">
          <div className="flex min-h-[400px] items-center justify-center bg-gradient-to-br from-sky-100 to-green-100 p-10">
            <img
              src={artwork}
              alt={pokemon.name}
              className="w-full max-w-sm drop-shadow-2xl"
            />
          </div>

          <div className="p-8 md:p-12">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-400">
                #{String(pokemon.id).padStart(3, "0")}
              </span>
              <Heart className="text-red-400" />
            </div>

            <h1 className="mt-3 text-4xl font-black capitalize text-slate-900">
              {pokemon.name}
            </h1>

            <div className="mt-5 flex flex-wrap gap-2">
              {pokemon.types.map((item) => (
                <span
                  key={item.type.name}
                  className="rounded-full bg-red-100 px-4 py-2 text-sm font-bold capitalize text-red-600"
                >
                  {item.type.name}
                </span>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#fffaf1] p-5">
                <p className="text-sm text-slate-400">Height</p>
                <p className="mt-2 text-2xl font-black text-slate-900">
                  {pokemon.height / 10} m
                </p>
              </div>

              <div className="rounded-2xl bg-[#fffaf1] p-5">
                <p className="text-sm text-slate-400">Weight</p>
                <p className="mt-2 text-2xl font-black text-slate-900">
                  {pokemon.weight / 10} kg
                </p>
              </div>
            </div>

            <h2 className="mt-8 text-xl font-black text-slate-900">
              Abilities
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {pokemon.abilities.map((item) => (
                <span
                  key={item.ability.name}
                  className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold capitalize text-slate-600"
                >
                  {item.ability.name.replace("-", " ")}
                </span>
              ))}
            </div>

            <h2 className="mt-8 text-xl font-black text-slate-900">
              Base Stats
            </h2>

            <div className="mt-4 space-y-4">
              {pokemon.stats.map((item) => (
                <div key={item.stat.name}>
                  <div className="mb-1 flex justify-between text-sm font-semibold capitalize text-slate-600">
                    <span>{item.stat.name.replace("-", " ")}</span>
                    <span>{item.base_stat}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-red-500"
                      style={{
                        width: `${Math.min(item.base_stat / 2.55, 100)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}