import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function CreateTask({ onCreate }) {
  const nav = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("Open");
  const [dueDate, setDueDate] = useState("");
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!title.trim()) e.title = "Title is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    onCreate({ title, description, priority, status, dueDate });
    nav("/");
  }

  return (
    <div className="bg-white p-6 rounded shadow max-w-2xl">
      <h2 className="text-lg font-semibold mb-4">Create Task</h2>
      <form onSubmit={handleSubmit}>
        <label className="block mb-3">
          <span>Title</span>
          <input className="border w-full p-2 rounded" value={title} onChange={(e) => setTitle(e.target.value)} />
          {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
        </label>

        <label className="block mb-3">
          <span>Description</span>
          <textarea className="border w-full p-2 rounded" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
        </label>

        <div className="grid grid-cols-3 gap-3 mb-4">
          <label>
            <span>Priority</span>
            <select className="border w-full p-2 rounded" value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </label>

          <label>
            <span>Status</span>
            <select className="border w-full p-2 rounded" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>Open</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>
          </label>

          <label>
            <span>Due Date</span>
            <input type="date" className="border w-full p-2 rounded" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </label>
        </div>

        <div className="flex gap-2">
          <button className="bg-indigo-600 text-white px-4 py-2 rounded">Create</button>
          <Link to="/" className="px-4 py-2 border rounded">Cancel</Link>
        </div>
      </form>
    </div>
  );
}




