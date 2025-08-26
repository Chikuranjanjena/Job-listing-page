import JobCard from "./components/JobCard";
import FilterBar from "./components/FilterBar";

async function getJobs() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/jobs`, {
    // no-store so filtering updates instantly during dev
    cache: "no-store",
  });
  return res.json();
}

export default async function Home({ searchParams }) {
  const allJobs = await getJobs();

  const title = (searchParams?.title || "").toLowerCase();
  const location = (searchParams?.location || "").toLowerCase();

  const jobs = allJobs.filter((j) => {
    const titleOk = title ? j.title.toLowerCase().includes(title) : true;
    const locOk = location ? j.location.toLowerCase().includes(location) : true;
    return titleOk && locOk;
  });

  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Job Listings</h2>
        <p className="page-subtitle">Find your next role from curated openings.</p>
      </div>

      <FilterBar />

      <section className="grid">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
        {jobs.length === 0 && (
          <div className="empty">
            <p>No jobs matched your filters. Try different keywords.</p>
          </div>
        )}
      </section>
    </>
  );
}
