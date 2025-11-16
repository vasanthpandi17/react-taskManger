import React, { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";

export default function TaskTable({ tasks, onDelete }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState({ key: "id", dir: "desc" });
  const [page, setPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    setPage(1);
  }, [search, statusFilter, sortBy, tasks]);

  function changeSort(key) {
    setSortBy((s) => ({ key, dir: s.key === key && s.dir === "asc" ? "desc" : "asc" }));
  }

  const filtered = useMemo(() => {
    let out = tasks.slice();

    if (search.trim()) {
      const q = search.toLowerCase();
      out = out.filter((t) =>
        (t.title || "").toLowerCase().includes(q) || (t.description || "").toLowerCase().includes(q)
      );
    }

    if (statusFilter !== "All") out = out.filter((t) => t.status === statusFilter);

    out.sort((a, b) => {
      const { key, dir } = sortBy;
      let va = a[key] ?? "";
      let vb = b[key] ?? "";

      if (key === "dueDate") {
        va = va ? Date.parse(va) : 0;
        vb = vb ? Date.parse(vb) : 0;
      }

      if (typeof va === "string") va = va.toLowerCase();
      if (typeof vb === "string") vb = vb.toLowerCase();

      if (va < vb) return dir === "asc" ? -1 : 1;
      if (va > vb) return dir === "asc" ? 1 : -1;
      return 0;
    });

    return out;
  }, [tasks, search, statusFilter, sortBy]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const pageData = filtered.slice((page - 1) * pageSize, page * pageSize);

  function gotoPage(n) {
    const p = Math.max(1, Math.min(totalPages, n));
    setPage(p);
  }

  return (
    <div className="bg-white p-4 rounded shadow">
      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <input
            placeholder="Search title or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 rounded border"
          />

          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 rounded border">
            <option>All</option>
            <option>Open</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>
        </div>

        {/* Sort buttons */}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <div>Showing <strong>{total === 0 ? 0 : (page - 1) * pageSize + 1}</strong> - <strong>{Math.min(page * pageSize, total)}</strong> of <strong>{total}</strong></div>
          <div className="ml-2">|</div>

          <button onClick={() => changeSort("title")} className="px-2 py-1 border rounded">Sort Title</button>
          <button onClick={() => changeSort("priority")} className="px-2 py-1 border rounded">Sort Priority</button>
          <button onClick={() => changeSort("dueDate")} className="px-2 py-1 border rounded">Sort Due</button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full table-auto">
          <thead>
            <tr className="text-left text-sm text-gray-600 border-b">
              <th className="py-2">#</th>
              <th className="py-2">Title</th>
              <th className="py-2">Priority</th>
              <th className="py-2">Status</th>
              <th className="py-2">Due</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {pageData.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-6 text-center text-gray-500">No tasks found.</td>
              </tr>
            ) : (
              pageData.map((t) => (
                <tr key={t.id} className="border-b hover:bg-gray-50">
                  <td className="py-2">{t.id}</td>

                  <td className="py-2">
                    <div className="font-medium">{t.title}</div>
                    <div className="text-xs text-gray-500">{t.description}</div>
                  </td>

                  <td className="py-2">{t.priority}</td>
                  <td className="py-2">{t.status}</td>
                  <td className="py-2">{t.dueDate || "—"}</td>

                  <td className="py-2">
                    <div className="flex gap-2">
                      <Link to={`/edit/${t.id}`} className="bg-blue-400 px-2 py-1 border rounded text-sm">Edit</Link>

                      <button
                        onClick={() => {
                          if (window.confirm("Delete this task?")) onDelete(t.id);
                        }}
                        className="bg-red-400 px-2 py-1 border rounded text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-2">
          <button onClick={() => gotoPage(page - 1)} className="px-3 py-1 border rounded" disabled={page === 1}>Prev</button>
          <button onClick={() => gotoPage(page + 1)} className="px-3 py-1 border rounded" disabled={page === totalPages}>Next</button>
        </div>

        <div className="text-sm text-gray-600">Page {page} of {totalPages}</div>
      </div>
    </div>
  );
}

