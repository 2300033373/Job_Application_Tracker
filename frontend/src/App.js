import React, { useEffect, useState } from "react";
import API from "./api";
import JobList from "./components/JobList";
import JobForm from "./components/JobForm";

function App() {
  const [jobs, setJobs] = useState([]);

  const fetchJobs = async () => {
    const res = await API.get("/jobs");
    setJobs(res.data);
  };

  useEffect(() => { fetchJobs(); }, []);

  const addJob = async (job) => {
    await API.post("/jobs", job);
    fetchJobs();
  };

  const updateJob = async (id, job) => {
    await API.put(`/jobs/${id}`, job);
    fetchJobs();
  };

  const deleteJob = async (id) => {
    await API.delete(`/jobs/${id}`);
    fetchJobs();
  };

  return (
    <div className="container">
      <h1>Online Job Application Tracker</h1>
      <JobForm onSubmit={addJob} />
      <JobList jobs={jobs} onUpdate={updateJob} onDelete={deleteJob} />
    </div>
  );
}

export default App;