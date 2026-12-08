import Link from "next/link";
import StatusBadge from "./StatusBadge";

export default function ComplaintCard({ complaint }) {
  return (
    <div className="bg-white p-5 rounded-xl border shadow-sm">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm text-black-500">
          {complaint.id}
        </span>

        <StatusBadge status={complaint.status} />
      </div>

      <h3 className="font-semibold text-lg">
        {complaint.title}
      </h3>

      <p className="text-black-500 text-sm mt-2">
        {complaint.category} · {complaint.location}
      </p>

      <p className="text-black-400 text-xs mt-3">
        Reported on {complaint.date}
      </p>

      <Link
        href={`/complaint/${complaint.id}`}
        className="inline-block mt-4 text-blue-600 text-sm font-semibold"
      >
        View Details →
      </Link>
    </div>
  );
}