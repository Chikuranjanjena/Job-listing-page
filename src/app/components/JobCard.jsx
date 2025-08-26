import Link from "next/link";

export default function JobCard({ job }) {
  return (
    <div className="card card-hover">
      <div className="card-head">
        <h3 className="job-title">{job.title}</h3>
        <span className="pill">{job.type}</span>
      </div>
      <p className="muted">{job.company} • {job.location}</p>
      <p className="job-snippet">{job.description.slice(0, 140)}...</p>

      <div className="card-actions">
        <span className="badge">₹ {job.salary}</span>
        <Link href={`/jobs/${job.id}`} className="btn">View Details</Link>
      </div>
    </div>
  );
}
