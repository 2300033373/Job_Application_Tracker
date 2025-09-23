export default function JobCard({ job }) {
  return (
    <div className="border p-4 rounded shadow">
      <h2 className="text-lg font-bold">{job.title} at {job.company}</h2>
      <p>Status: {job.status}</p>
      <p>Applied on: {new Date(job.dateApplied).toLocaleDateString()}</p>
      <p>Follow up: {new Date(job.followUpDate).toLocaleDateString()}</p>
    </div>
  );
}