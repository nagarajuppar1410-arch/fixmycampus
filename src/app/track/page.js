"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import StatusBadge from "../components/StatusBadge";
import { useComplaints } from "@/context/ComplaintContext";

export default function TrackComplaint() {
  const { complaints } = useComplaints();
  const [search, setSearch] = useState("");
  const [result, setResult] = useState(null);

  function handleSearch(e) {
    e.preventDefault();

    const found = complaints.find(
      (item) => item.id.toLowerCase() === search.trim().toLowerCase()
    );

    setResult(found || "not-found");
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="max-w-xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold text-center">
          Track Your Complaint
        </h1>

        <p className="text-gray-500 text-center mt-3">
          Enter your complaint ID to check its progress.
        </p>

        <form onSubmit={handleSearch} className="flex gap-2 mt-8">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Example: FC123456"
            className="flex-1 border p-3 rounded-lg"
            required
          />

          <button className="bg-blue-600 text-white px-5 rounded-lg">
            Track
          </button>
        </form>

        {result === "not-found" && (
          <p className="text-red-600 mt-6">
            No complaint found with this ID.
          </p>
        )}

        {result && result !== "not-found" && (
          <div className="bg-white border rounded-xl p-6 mt-8">
            <p className="text-gray-500 text-sm">{result.id}</p>
            <h2 className="font-bold text-xl mt-2">{result.title}</h2>
            <p className="text-gray-500 mt-2">{result.location}</p>
            <div className="mt-5">
              <StatusBadge status={result.status} />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}