"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-white border-b px-6 py-4 flex justify-between items-center">
      <Link href="/" className="flex items-center gap-2">
        <GraduationCap className="text-blue-600" size={28} />
        <span className="text-xl font-bold text-slate-900">
          FixMyCampus
        </span>
      </Link>

      <div className="flex gap-5 items-center text-sm font-medium">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        <Link href="/student" className="hover:text-blue-600">Dashboard</Link>
        <Link href="/report" className="hover:text-blue-600">Report Issue</Link>
        <Link href="/track" className="hover:text-blue-600">Track</Link>
        <Link
          href="/login"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Login
        </Link>
      </div>
    </nav>
  );
}