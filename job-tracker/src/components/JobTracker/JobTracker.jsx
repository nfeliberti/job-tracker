import { useState, useEffect } from "react"
import { v4 as uuidv4 } from "uuid"
import JobForm from "./JobForm"
import JobCard from "./JobCard"

export default function JobTracker() {

  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem("jobs")
    return savedJobs ? JSON.parse(savedJobs) : []
  })

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs))
  }, [jobs])

  function addJob(company, position, status) {

    const newJob = {
      id: uuidv4(),
      company,
      position,
      status,
      date: new Date().toLocaleDateString()
    }

    setJobs(prev => [...prev, newJob])
  }

  function deleteJob(id) {
    setJobs(prev => prev.filter(job => job.id !== id))
  }

  const appliedJobs = jobs.filter(job => job.status === "Applied")
  const interviewJobs = jobs.filter(job => job.status === "Interview")
  const offerJobs = jobs.filter(job => job.status === "Offer")
  const rejectedJobs = jobs.filter(job => job.status === "Rejected")

  return (
    <div className="max-w-7xl mx-auto">

      {/* Header */}
      <header className="mb-10">
        <h1 className="text-3xl font-semibold">
          Job Application Tracker
        </h1>
        <p className="text-gray-500 mt-2">
          Track your job search pipeline.
        </p>
      </header>

      {/* Form */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm mb-10">
        <JobForm addJob={addJob} />
      </div>

      {/* Kanban Board */}
      <div className="grid md:grid-cols-4 gap-6">

        {/* Applied */}
        <div>
          <h2 className="font-semibold mb-4">Applied</h2>
          <div className="space-y-4">
            {appliedJobs.map(job => (
              <JobCard key={job.id} job={job} deleteJob={deleteJob} />
            ))}
          </div>
        </div>

        {/* Interview */}
        <div>
          <h2 className="font-semibold mb-4">Interview</h2>
          <div className="space-y-4">
            {interviewJobs.map(job => (
              <JobCard key={job.id} job={job} deleteJob={deleteJob} />
            ))}
          </div>
        </div>

        {/* Offer */}
        <div>
          <h2 className="font-semibold mb-4">Offer</h2>
          <div className="space-y-4">
            {offerJobs.map(job => (
              <JobCard key={job.id} job={job} deleteJob={deleteJob} />
            ))}
          </div>
        </div>

        {/* Rejected */}
        <div>
          <h2 className="font-semibold mb-4">Rejected</h2>
          <div className="space-y-4">
            {rejectedJobs.map(job => (
              <JobCard key={job.id} job={job} deleteJob={deleteJob} />
            ))}
          </div>
        </div>

      </div>

    </div>
  )
}