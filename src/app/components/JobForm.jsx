"use client";

import { useState } from "react";

export default function JobForm({ jobId }) {
  const [data, setData] = useState({ name: "", email: "", notes: "" });
  const [done, setDone] = useState(false);

  function handleChange(e) {
    setData((d) => ({ ...d, [e.target.name]: e.target.value }));
  }

  function submit(e) {
    e.preventDefault();
    // Demo: just log it. Here you could POST to an API or service.
    console.log("Application:", { jobId, ...data });
    setDone(true);
  }

  if (done) {
    return <p className="success">✅ Application submitted. We’ll be in touch!</p>;
  }

  return (
    <form className="form" onSubmit={submit}>
      <label className="label">
        Full name
        <input
          className="input"
          name="name"
          value={data.name}
          onChange={handleChange}
          required
        />
      </label>

      <label className="label">
        Email
        <input
          type="email"
          className="input"
          name="email"
          value={data.email}
          onChange={handleChange}
          required
        />
      </label>

      <label className="label">
        Notes (optional)
        <textarea
          className="textarea"
          rows={4}
          name="notes"
          value={data.notes}
          onChange={handleChange}
          placeholder="Anything you'd like to share…"
        />
      </label>

      <button className="btn" type="submit">Submit Application</button>
    </form>
  );
}
