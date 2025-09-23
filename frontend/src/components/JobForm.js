import React, { useState } from "react";

function JobForm({ onSubmit }) {
  const [form, setForm] = useState({
    company: "",
    position: "",
    location: "",
    status: "Applied",
    notes: ""
  });

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value});

  const submit = (e) => {
    e.preventDefault();
    onSubmit({...form, appliedDate: new Date().toISOString().split('T')[0]});
    setForm({company:"",position:"",location:"",status:"Applied",notes:""});
  };

  return (
    <form onSubmit={submit}>
      <input name="company" value={form.company} onChange={handleChange} placeholder="Company" required />
      <input name="position" value={form.position} onChange={handleChange} placeholder="Position" required />
      <input name="location" value={form.location} onChange={handleChange} placeholder="Location" />
      <select name="status" value={form.status} onChange={handleChange}>
        <option>Applied</option>
        <option>Interview</option>
        <option>Offer</option>
        <option>Rejected</option>
      </select>
      <input name="notes" value={form.notes} onChange={handleChange} placeholder="Notes" />
      <button type="submit">Add Job</button>
    </form>
  );
}

export default JobForm;