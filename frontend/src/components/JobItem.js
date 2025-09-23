import React from "react";

function JobItem({ job, onUpdate, onDelete }) {
  return (
    <div style={{border:"1px solid #ccc", padding: 8, margin: 8}}>
      <h3>{job.company} — {job.position}</h3>
      <p>{job.location} | {job.status} | Applied: {job.appliedDate}</p>
      <p>{job.notes}</p>
      <button onClick={() => onUpdate(job.id, {...job, status: "Interview"})}>Mark Interview</button>
      <button onClick={() => onDelete(job.id)}>Delete</button>
    </div>
  );
}

export default JobItem;