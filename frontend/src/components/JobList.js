import React from "react";
import JobItem from "./JobItem";

function JobList({ jobs, onUpdate, onDelete }) {
  return (
    <div>
      {jobs.length === 0 ? <p>No jobs yet</p> :
        jobs.map(job => (
          <JobItem key={job.id} job={job} onUpdate={onUpdate} onDelete={onDelete} />
        ))
      }
    </div>
  );
}

export default JobList;