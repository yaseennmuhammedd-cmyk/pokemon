import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
  page,
  setPage,
  totalPages,
}) {
  return (
    <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
        className="flex items-center gap-2 rounded-full border border-orange-100 bg-white px-4 py-3 text-sm font-bold text-slate-600 disabled:opacity-40"
      >
        <ChevronLeft size={17} /> Previous
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1)
        .filter(
          (number) =>
            number === 1 ||
            number === totalPages ||
            Math.abs(number - page) <= 1
        )
        .map((number, index, array) => (
          <div key={number} className="flex items-center gap-2">
            {index > 0 &&
              array[index - 1] !== number - 1 && (
                <span className="px-1 text-slate-400">...</span>
              )}

            <button
              onClick={() => setPage(number)}
              className={`h-11 w-11 rounded-full font-bold ${
                page === number
                  ? "bg-red-500 text-white"
                  : "border border-orange-100 bg-white text-slate-600 hover:bg-orange-50"
              }`}
            >
              {number}
            </button>
          </div>
        ))}

      <button
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
        className="flex items-center gap-2 rounded-full border border-orange-100 bg-white px-4 py-3 text-sm font-bold text-slate-600 disabled:opacity-40"
      >
        Next <ChevronRight size={17} />
      </button>
    </div>
  );
}