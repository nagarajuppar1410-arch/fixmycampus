"use client";

import Navbar from "../components/Navbar";
import ComplaintCard from "../components/ComplaintCard";
import { useComplaints } from "@/context/ComplaintContext";
import Link from "next/link";

export default function StudentDashboard() {
  const { complaints, loaded } = useComplaints();

  if (!loaded) return <p className="p-8">Loading...</p>;

  const pending = complaints.filter(c => c.status === "Pending").length;
  const progress = complaints.filter(c => c.status === "In Progress").length;
  const resolved = complaints.filter(c => c.status === "Resolved").length;

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="max-w-7xl mx-auto p-6 md:p-10">
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold">Student Dashboard</h1>
            <p className="text-gray-500 mt-2">
              Manage and track your campus complaints.
            </p>
          </div>

          <Link href="/report" className="bg-blue-600 text-white px-5 py-3 rounded-lg">
            + Report Issue
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mt-10">
          {[
            { label: "Pending", count: pending },
            { label: "In Progress", count: progress },
            { label: "Resolved", count: resolved },
          ].map((item) => (
            <div key={item.label} className="bg-white border p-6 rounded-xl">
              <p className="text-gray-500">{item.label}</p>
              <h2 className="text-4xl font-bold mt-3">{item.count}</h2>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mt-12 mb-6">
          My Complaints
        </h2>

        {complaints.length === 0 ? (
          <div className="bg-white p-10 rounded-xl text-center border">
            <h3 className="font-semibold text-lg">No complaints yet</h3>
            <p className="text-gray-500 mt-2">
              Submit your first campus issue.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {complaints.map((item) => (
              <ComplaintCard key={item.id} complaint={item} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}