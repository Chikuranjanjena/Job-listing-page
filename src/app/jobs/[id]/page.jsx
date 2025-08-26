import Link from "next/link";
import JobForm from "../../components/JobForm";

async function getJobs() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/jobs`, {
    cache: "no-store",
  });
  return res.json();
}

export default async function JobDetail({ params }) {
  const jobs = await getJobs();
  const job = jobs.find((j) => String(j.id) === String(params.id));

  if (!job) {
    return (
      <div className="card">
        <p>Job not found.</p>
        <Link href="/" className="btn">Back to Jobs</Link>
      </div>
    );
  }

  return (
    <article className="detail">
      <div className="card">
        <div className="detail-head">
          <h1 className="detail-title">{job.title}</h1>
          <span className="pill">{job.type}</span>
        </div>
        <p className="muted">{job.company} • {job.location}</p>
        <p className="detail-desc">{job.description}</p>

        <div className="detail-meta">
          <div><strong>Salary:</strong> {job.salary}</div>
          <div><strong>Experience:</strong> {job.experience}</div>
          <div><strong>Posted:</strong> {job.posted}</div>
        </div>

        <Link href="/" className="btn btn-outline">← Back to all jobs</Link>
      </div>

      <div className="card">
        <h2 className="section-title">Apply for this job</h2>
        <JobForm jobId={job.id} />
      </div>
    </article>
  );
}


