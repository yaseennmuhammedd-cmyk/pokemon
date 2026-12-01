import { Search, ArrowRight } from "lucide-react";

export default function Hero({ search, setSearch }) {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-16 md:grid-cols-2">
      <div>
        <div className="mb-5 inline-block rounded-full bg-orange-100 px-5 py-2 text-sm font-bold text-orange-600">
          ✨ Welcome to the Pokémon world
        </div>

        <h1 className="max-w-xl text-5xl font-black leading-tight text-slate-900 md:text-6xl">
          Discover the World of{" "}
          <span className="text-red-500">Pokémon</span>
        </h1>

        <p className="mt-6 max-w-lg text-lg leading-8 text-slate-500">
          Explore amazing Pokémon, discover their abilities, learn about
          their types and build your own collection.
        </p>

        <div className="mt-8 flex max-w-xl flex-col gap-3 rounded-full bg-white p-2 shadow-lg sm:flex-row">
          <div className="flex flex-1 items-center gap-3 px-4">
            <Search className="text-slate-400" />

            <input
              type="text"
              placeholder="Search Pokémon..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent py-3 outline-none"
            />
          </div>

          <button
            onClick={() =>
              document
                .getElementById("explore")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="flex items-center justify-center gap-2 rounded-full bg-red-500 px-7 py-3 font-bold text-white hover:bg-red-600"
          >
            Explore <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div className="relative flex min-h-[390px] items-center justify-center overflow-hidden rounded-[40px] bg-gradient-to-br from-sky-200 via-yellow-100 to-green-200">
        <div className="absolute left-8 top-10 h-20 w-20 rounded-full bg-white/50 blur-xl" />

        <div className="absolute bottom-8 right-8 h-32 w-32 rounded-full bg-green-300/50 blur-2xl" />

        <img
          src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
          alt="Pikachu"
          className="absolute z-10 w-48 drop-shadow-xl md:w-60"
        />

        <img
          src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png"
          alt="Charmander"
          className="absolute bottom-5 left-3 z-20 w-28 drop-shadow-lg md:w-36"
        />

        <img
          src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png"
          alt="Squirtle"
          className="absolute bottom-5 right-3 z-20 w-28 drop-shadow-lg md:w-36"
        />

        <span className="absolute right-8 top-8 text-5xl">⭐</span>
        <span className="absolute left-8 top-32 text-4xl">✨</span>
      </div>
    </section>
  );
}