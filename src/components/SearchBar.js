"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function SearchBar({ initialValue = "" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(initialValue);

  function handleSubmit(e) {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (query.trim()) params.set("q", query.trim());
    else params.delete("q");
    router.push(`/properties?${params.toString()}`);
  }

  function handleClear() {
    setQuery("");
    const params = new URLSearchParams(searchParams.toString());
    params.delete("q");
    const queryString = params.toString();
    router.push(queryString ? `/properties?${queryString}` : "/properties");
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-xl items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-2 py-2 shadow-sm">
      <svg xmlns="http://www.w3.org/2000/svg" className="ml-3 h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
      </svg>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by title, area, or society..."
        className="w-full bg-transparent px-2 py-2 text-sm text-slate-700 outline-none"
      />
      {query && (
        <button type="button" onClick={handleClear} className="rounded-full px-3 py-1 text-sm text-slate-500 hover:bg-slate-200 hover:text-slate-800">
          Clear
        </button>
      )}
      <button
        type="submit"
        className="whitespace-nowrap rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-dark"
      >
        Search
      </button>
    </form>
  );
}
