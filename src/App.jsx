import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import CreateTask from "./pages/CreateTask";
import EditTask from "./pages/EditTask";

const initialTasks = [
  { id: 1, title: "Fix login bug", description: "Resolve error.", priority: "High", status: "Open", dueDate: "2025-11-25" },
  { id: 2, title: "Design landing", description: "Hero section.", priority: "Medium", status: "In Progress", dueDate: "2025-11-30" }
];

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [nextId, setNextId] = useState(3);

  function addTask(task) {
    task.id = nextId;
    setTasks([task, ...tasks]);
    setNextId(nextId + 1);
  }

  function updateTask(updated) {
    setTasks(tasks.map((t) => (t.id === updated.id ? updated : t)));
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow p-4">
          <div className="max-w-5xl mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-semibold text-indigo-600">Task Manager</h1>
            <nav className="space-x-3">
              <Link to="/" className="hover:underline">Home</Link>
              <Link to="/create" className="bg-indigo-600 text-white px-3 py-1 rounded">Create Task</Link>
            </nav>
          </div>
        </header>

        <main className="max-w-5xl mx-auto p-4">
          <Routes>
            <Route path="/" element={<Home tasks={tasks} onDelete={deleteTask} />} />
            <Route path="/create" element={<CreateTask onCreate={addTask} />} />
            <Route path="/edit/:id" element={<EditTask tasks={tasks} onUpdate={updateTask} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

