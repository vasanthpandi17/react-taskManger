import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function EditTask({ tasks, onUpdate }) {
  const { id } = useParams();
  const nav = useNavigate();
  const task = tasks.find((t) => String(t.id) === id);

  if (!task) return <div className="p-4 bg-white rounded shadow">Task not found</div>;

  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [priority, setPriority] = useState(task.priority);
  const [status, setStatus] = useState(task.status);
  const [dueDate, setDueDate] = useState(task.dueDate);

  function handleSubmit(e) {
    e.preventDefault();
    onUpdate({ id: task.id, title, description, priority, status, dueDate });
    nav("/");
  }

  return (
    <div className="bg-white p-6 rounded shadow max-w-2xl">
      <h2 className="text-lg font-semibold mb-4">Edit Task</h2>
      <form onSubmit={handleSubmit}>
        <label className="block mb-3">
          <span>Title</span>
          <input className="border w-full p-2 rounded" value={title} onChange={(e) => setTitle(e.target.value)} />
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

        <button className="bg-indigo-600 text-white px-4 py-2 rounded">Save</button>
      </form>
    </div>
  );
}

