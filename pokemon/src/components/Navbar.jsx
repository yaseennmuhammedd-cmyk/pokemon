import { Link } from "react-router-dom";
import { CircleDot, Star } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="mx-auto mt-5 flex max-w-7xl items-center justify-between rounded-2xl bg-white px-6 py-4 shadow-md">
      <Link to="/" className="flex items-center gap-2">
        <CircleDot className="h-8 w-8 text-red-500" />
        <span className="text-xl font-black tracking-wider text-slate-900">
          POKÉDEX
        </span>
      </Link>

      <div className="hidden items-center gap-8 font-semibold text-slate-600 md:flex">
        <Link to="/" className="rounded-full bg-red-500 px-5 py-2 text-white">
          Home
        </Link>
        <a href="#explore" className="transition hover:text-red-500">
          Explore
        </a>
        <a href="#favorites" className="transition hover:text-red-500">
          Favorites
        </a>
        <a href="#about" className="transition hover:text-red-500">
          About
        </a>
      </div>

      <a
        href="#explore"
        className="flex items-center gap-2 rounded-full bg-red-500 px-5 py-3 font-bold text-white transition hover:bg-red-600"
      >
        <Star size={17} />
        Get Started
      </a>
    </nav>
  );
}