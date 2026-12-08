import Link from "next/link";
import Navbar from "./components/Navbar";
import {
  GraduationCap,
  ClipboardList,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm">
            Smart Campus Management
          </span>

          <h1 className="text-5xl font-bold text-slate-900 mt-7 leading-tight">
            Make Your Campus
            <span className="text-blue-600"> Better Together.</span>
          </h1>

          <p className="text-gray-500 mt-6 text-lg">
            Report campus problems, track complaints and help
            create a better learning environment.
          </p>

          <div className="flex gap-4 mt-8">
            <Link
              href="/report"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg"
            >
              Report an Issue <ArrowRight className="inline ml-2" size={18}/>
            </Link>

            <Link
              href="/track"
              className="border px-6 py-3 rounded-lg"
            >
              Track Complaint
            </Link>
          </div>
        </div>

        <div className="bg-blue-600 rounded-3xl p-12 text-white">
          <GraduationCap size={70} />

          <h2 className="text-3xl font-bold mt-8">
            Your Campus.
            <br />
            Your Voice.
          </h2>

          <p className="mt-4 text-blue-100">
            Every report helps improve campus facilities
            and student experiences.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-20 grid md:grid-cols-3 gap-6">
        {[
          {
            icon: ClipboardList,
            title: "Easy Reporting",
            desc: "Submit campus issues with descriptions and photos.",
          },
          {
            icon: ShieldCheck,
            title: "Transparent Tracking",
            desc: "Check the status of your complaints.",
          },
          {
            icon: GraduationCap,
            title: "Better Campus",
            desc: "Help improve campus facilities together.",
          },
        ].map((item, index) => (
          <div key={index} className="bg-white p-7 rounded-xl shadow-sm border">
            <item.icon size={32} className="text-blue-600" />
            <h3 className="font-bold text-xl mt-4">{item.title}</h3>
            <p className="text-gray-500 mt-2">{item.desc}</p>
          </div>
        ))}
      </section>
    </main>
  );
}