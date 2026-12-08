"use client";

import { useParams } from "next/navigation";
import Navbar from "../../components/Navbar";
import StatusBadge from "../../components/StatusBadge";
import { useComplaints } from "@/context/ComplaintContext";

export default function ComplaintDetails() {
  const { id } = useParams();
  const { complaints, loaded } = useComplaints();

  if (!loaded) return <p className="p-8">Loading...</p>;

  const complaint = complaints.find((item) => item.id === id);

  if (!complaint) {
    return (
      <main>
        <Navbar />
        <p className="text-center mt-20">Complaint not found.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="max-w-2xl mx-auto p-6 py-12">
        <div className="bg-white p-8 rounded-xl border">
          <p className="text-black-500">{complaint.id}</p>

          <h1 className="text-3xl font-bold mt-3">
            {complaint.title}
          </h1>

          <div className="mt-5">
            <StatusBadge status={complaint.status} />
          </div>

          <hr className="my-6" />

          <p><strong>Category:</strong> {complaint.category}</p>
          <p className="mt-3"><strong>Location:</strong> {complaint.location}</p>
          <p className="mt-3"><strong>Date:</strong> {complaint.date}</p>

          <h3 className="font-bold mt-6">Description</h3>
          <p className="text-black-600 mt-2">{complaint.description}</p>
        </div>
      </div>
    </main>
  );
}