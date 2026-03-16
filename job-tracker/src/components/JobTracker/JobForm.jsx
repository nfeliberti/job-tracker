import { useState } from "react"
import { motion } from "framer-motion"

export default function JobForm({ addJob }) {

  const [company, setCompany] = useState("")
  const [position, setPosition] = useState("")
  const [status, setStatus] = useState("Applied")

  function handleSubmit() {

    if (!company || !position) return

    addJob(company, position, status)

    setCompany("")
    setPosition("")
    setStatus("Applied")
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      className="bg-slate-900/70 border border-purple-500/20 rounded-2xl p-8 max-w-3xl mx-auto"
    >

      {/* Company Input */}
      <input
        placeholder="Company Name"
        value={company}
        onChange={e => setCompany(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      {/* Position Input */}
      <input
        placeholder="Job Position"
        value={position}
        onChange={e => setPosition(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      {/* Status Dropdown */}
      <select
        value={status}
        onChange={e => setStatus(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
      </select>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
      >
        Add Application
      </button>

    </motion.div>
  )
}