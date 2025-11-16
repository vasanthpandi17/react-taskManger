import TaskTable from "../components/TaskTable";
import React from "react";

export default function Home({ tasks, onDelete }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">All Tasks</h2>
      <TaskTable tasks={tasks} onDelete={onDelete} />
    </div>
  );
}
