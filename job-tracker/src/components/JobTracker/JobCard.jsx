import { FaTrash } from "react-icons/fa"

export default function JobCard({ job, deleteJob }) {

function getStatusBadge(status) {
  switch (status) {
    case "Applied":
      return "bg-blue-100 text-blue-700"
    case "Interview":
      return "bg-yellow-100 text-yellow-700"
    case "Offer":
      return "bg-green-100 text-green-700"
    case "Rejected":
      return "bg-red-100 text-red-700"
    default:
      return "bg-gray-100 text-gray-600"
  }
}

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">

      {/* Company Name */}
      <h3 className="text-lg font-semibold text-gray-900">
        {job.company}
      </h3>

      {/* Position */}
      <p className="text-sm text-gray-400 mt-2">
        {job.position}
      </p>

      {/* Status */}
      <span className={`inline-block mt-3 px-3 py-1 text-xs font-medium rounded-full ${getStatusBadge(job.status)}`}>
         {job.status}
      </span>

      {/* Date */}
      <p className="text-sm text-gray-500 mt-2">
        Applied: {job.date}
      </p>

      {/* Delete Button */}
      <button
        onClick={() => deleteJob(job.id)}
        className="mt-5 flex items-center gap-2 text-red-400 hover:text-red-300 transition"
      >
        <FaTrash />
        Delete
      </button>

    </div>
  )
}