"use client";
import { useState } from "react";

export default function SearchBar({ onSearch }: { onSearch: (city: string) => void }) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) onSearch(value.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-md">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter city name..."
        className="flex-1 px-4 py-2 rounded-xl border border-white/20 bg-white/10 text-white placeholder-white/50 backdrop-blur focus:outline-none focus:ring-2 focus:ring-white/40"
      />
      <button
        type="submit"
        className="px-5 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white font-medium transition"
      >
        Search
      </button>
    </form>
  );
}
