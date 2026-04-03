import React, { useState } from "react";
import "./Dolist.css";

function Dolist() {
  const [task, setTask] = useState(""); // current input
  const [tasks, setTasks] = useState([]); // list of tasks

  // Add a task
  const addTask = () => {
    if (task.trim() === "") return; // ignore empty tasks
    setTasks([...tasks, task]);
    setTask(""); // clear input
  };

  // Remove a task by index
  const removeTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      <h1 >To-Do List</h1>

      <input
        type="text"
        placeholder="Enter a task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTask}>Add Task</button>

      <ul>
        {tasks.map((t, index) => (
          <li key={index} style={{ marginTop: "5px" }}>
            {t}{" "}
            <button onClick={() => removeTask(index)} style={{ marginLeft: "10px" }}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dolist;