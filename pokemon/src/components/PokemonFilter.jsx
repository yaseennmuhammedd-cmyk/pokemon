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

export default function PokemonFilter({
  selectedType,
  setSelectedType,
}) {
  return (
    <div className="flex flex-wrap gap-3">
      {types.map((type) => (
        <button
          key={type}
          onClick={() => setSelectedType(type)}
          className={`rounded-full px-6 py-3 text-sm font-bold capitalize transition ${
            selectedType === type
              ? "bg-red-500 text-white shadow-md"
              : "border border-orange-100 bg-white text-slate-600 hover:bg-orange-50"
          }`}
        >
          {type === "all" ? "All Types" : type}
        </button>
      ))}
    </div>
  );
}