export default function JobCard({ job }) {
  return (
    <div className="border p-4 rounded-lg shadow-md mb-4 bg-white hover:shadow-lg transition">
      <h2 className="text-lg font-bold text-blue-600">{job.title}</h2>
      <p className="text-gray-700">Company: <span className="font-medium">{job.company}</span></p>
      <p className="text-gray-700">Status: <span className="font-medium">{job.status}</span></p>
      <p className="text-gray-500 text-sm">Applied on: {new Date(job.dateApplied).toLocaleDateString()}</p>
      {job.followUpDate && (
        <p className="text-gray-500 text-sm">Follow-up: {new Date(job.followUpDate).toLocaleDateString()}</p>
      )}
      {job.notes && <p className="mt-2 italic text-gray-600">"{job.notes}"</p>}
    </div>
  );
}