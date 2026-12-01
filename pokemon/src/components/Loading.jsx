function Loading() {
  return (
    <div className="flex justify-center items-center py-20">

      <div className="h-12 w-12 rounded-full border-4 border-red-200 border-t-red-600 animate-spin"></div>

      <p className="ml-4 font-bold text-[#172044]">
        Loading Pokémon...
      </p>

    </div>
  );
}

export default Loading;