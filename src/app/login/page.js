"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";

export default function Login() {
  const [role, setRole] = useState("Student");
  const router = useRouter();

  function handleLogin(e) {
    e.preventDefault();

    localStorage.setItem("userRole", role);

    router.push(role === "Admin" ? "/admin" : "/student");
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="max-w-md mx-auto px-6 py-16">
        <div className="bg-white p-8 rounded-xl border shadow-sm">
          <h1 className="text-3xl font-bold text-center">Welcome Back</h1>

          <p className="text-black-500 text-center mt-2">
            Login to FixMyCampus
          </p>

          <form onSubmit={handleLogin} className="space-y-5 mt-8">
            <div>
              <label className="font-medium">Select Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full border p-3 rounded-lg mt-2"
              >
                <option>Student</option>
                <option>Admin</option>
              </select>
            </div>

            <button className="w-full bg-blue-600 text-white p-3 rounded-lg">
              Continue
            </button>
          </form>

          <p className="text-xs text-black-400 mt-5 text-center">
            Demo login only. This is not secure authentication.
          </p>
        </div>
      </div>
    </main>
  );
}