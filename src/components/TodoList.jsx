import React, { useState, useEffect } from "react";
import TodoItem from "./TodoItem";
import TodoForm from "./TodoForm";

const TodoList = () => {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [sortPriority, setSortPriority] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => setTasks([...tasks, task]);

  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const toggleComplete = (id) =>
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );

  const editTask = (id, newText) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: newText } : t)));

  // Filter & Sort
  let filteredTasks = tasks.filter((t) =>
    t.text.toLowerCase().includes(search.toLowerCase())
  );
  if (sortPriority) {
    const priorityOrder = { High: 1, Medium: 2, Low: 3 };
    filteredTasks.sort(
      (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
    );
  }

  return (
    <div>
      {/* Add Task Form */}
      <TodoForm addTask={addTask} />

      {/* Search + Sort */}
      <div className="flex flex-col sm:flex-row justify-between mb-4 gap-3">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 p-3 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          onClick={() => setSortPriority(!sortPriority)}
          className="bg-gray-700 text-white px-5 py-3 rounded-lg shadow-md hover:bg-gray-900 transition"
        >
          {sortPriority ? "Unsort" : "Sort by Priority"}
        </button>
      </div>

      {/* Task List */}
      {filteredTasks.length === 0 ? (
        <p className="text-gray-500 text-center">No tasks yet...</p>
      ) : (
        <ul className="space-y-4">
          {filteredTasks.map((task) => (
            <TodoItem
              key={task.id}
              task={task}
              deleteTask={deleteTask}
              toggleComplete={toggleComplete}
              editTask={editTask}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default TodoList;
