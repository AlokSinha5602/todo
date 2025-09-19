import React, { useState } from "react";

const TodoItem = ({ task, deleteTask, toggleComplete, editTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const handleEdit = () => {
    editTask(task.id, newText);
    setIsEditing(false);
  };

  return (
    <li
      className={`flex justify-between items-center p-4 rounded-lg shadow-md border ${
        task.completed
          ? "bg-green-100 border-green-300 line-through"
          : "bg-white border-gray-200"
      }`}
    >
      <div>
        {isEditing ? (
          <input
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            className="p-2 border rounded-lg"
          />
        ) : (
          <span className="font-medium text-gray-800">{task.text}</span>
        )}
        <span
          className={`ml-3 px-2 py-1 rounded-full text-xs font-bold ${
            task.priority === "High"
              ? "bg-red-200 text-red-800"
              : task.priority === "Medium"
              ? "bg-yellow-200 text-yellow-800"
              : "bg-green-200 text-green-800"
          }`}
        >
          {task.priority}
        </span>
      </div>

      <div className="flex gap-2">
        {isEditing ? (
          <button
            onClick={handleEdit}
            className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => toggleComplete(task.id)}
          className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600"
        >
          {task.completed ? "Undo" : "Done"}
        </button>

        <button
          onClick={() => deleteTask(task.id)}
          className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
