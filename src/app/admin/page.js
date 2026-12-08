"use client";

import Navbar from "../components/Navbar";
import StatusBadge from "../components/StatusBadge";
import { useComplaints } from "@/context/ComplaintContext";

export default function AdminDashboard() {
  const { complaints, updateStatus, loaded } = useComplaints();

  if (!loaded) return <p className="p-8">Loading...</p>;

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="max-w-7xl mx-auto p-6 md:p-10">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-black-500 mt-2">
          Manage and monitor campus complaints.
        </p>

        <div className="grid md:grid-cols-3 gap-5 mt-8">
          {["Pending", "In Progress", "Resolved"].map((status) => (
            <div key={status} className="bg-white p-6 border rounded-xl">
              <p className="text-black-500">{status}</p>
              <h2 className="text-3xl font-bold mt-2">
                {complaints.filter(c => c.status === status).length}
              </h2>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border mt-10 overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-4">Complaint ID</th>
                <th className="p-4">Issue</th>
                <th className="p-4">Category</th>
                <th className="p-4">Status</th>
                <th className="p-4">Update</th>
              </tr>
            </thead>

            <tbody>
              {complaints.map((item) => (
                <tr key={item.id} className="border-t">
                  <td className="p-4">{item.id}</td>
                  <td className="p-4">{item.title}</td>
                  <td className="p-4">{item.category}</td>
                  <td className="p-4">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="p-4">
                    <select
                      value={item.status}
                      onChange={(e) =>
                        updateStatus(item.id, e.target.value)
                      }
                      className="border p-2 rounded-lg"
                    >
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Resolved</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {complaints.length === 0 && (
            <p className="p-8 text-center text-gray-500">
              No complaints submitted yet.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}