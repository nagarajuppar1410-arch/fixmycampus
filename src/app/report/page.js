"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import { useComplaints } from "@/context/ComplaintContext";

export default function ReportIssue() {
  const router = useRouter();
  const { addComplaint } = useComplaints();

  const [form, setForm] = useState({
    title: "",
    category: "Infrastructure",
    location: "",
    description: "",
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.title || !form.location || !form.description) {
      alert("Please fill all required fields.");
      return;
    }

    const id = addComplaint(form);

    alert("Complaint submitted successfully! ID: " + id);

    router.push("/student");
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="max-w-2xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold">Report a Campus Issue</h1>

        <p className="text-gray-500 mt-2">
          Provide details about the problem you experienced.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-7 mt-8 rounded-xl border shadow-sm space-y-5"
        >
          <div>
            <label className="font-medium">Issue Title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Example: Classroom projector not working"
              className="w-full border p-3 rounded-lg mt-2"
              required
            />
          </div>

          <div>
            <label className="font-medium">Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg mt-2"
            >
              <option>Infrastructure</option>
              <option>Electricity</option>
              <option>Water Supply</option>
              <option>Cleanliness</option>
              <option>Technology</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="font-medium">Location</label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Example: Block A, Room 204"
              className="w-full border p-3 rounded-lg mt-2"
              required
            />
          </div>

          <div>
            <label className="font-medium">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the issue..."
              rows="5"
              className="w-full border p-3 rounded-lg mt-2"
              required
            />
          </div>

          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">
            Submit Complaint
          </button>
        </form>
      </div>
    </main>
  );
}