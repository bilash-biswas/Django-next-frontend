"use client";

import { useState } from "react";
import { useAppDispatch } from "@/hooks/redux";
import { updateTask, deleteTask } from "@/store/taskSlice";

const TaskItem = ({ task }) => {
  const dispatch = useAppDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(task);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await dispatch(updateTask({ id: task.id, taskData: editData })).unwrap();
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  const handleDelete = async () => {
    try {
      await dispatch(deleteTask(task.id)).unwrap();
    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  if (isEditing) {
    return (
      <div className="bg-white p-4 rounded-lg shadow-md border-2 border-blue-300">
        <form onSubmit={handleUpdate} className="space-y-3">
          <input
            type="text"
            name="title"
            value={editData.title}
            onChange={handleChange}
            required
            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
          />
          <textarea
            name="description"
            value={editData.description}
            onChange={handleChange}
            rows={2}
            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
          />
          <div className="flex items-center">
            <input
              type="checkbox"
              name="completed"
              checked={editData.completed}
              onChange={handleChange}
              className="h-3 w-3 text-blue-600"
            />
            <label className="ml-1 text-xs text-gray-700">Completed</label>
          </div>
          <div className="flex space-x-2">
            <button
              type="submit"
              className="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded text-xs"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-2 py-1 rounded text-xs"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div
      className={`bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow ${
        task.completed ? "opacity-70 bg-gray-50" : ""
      }`}
    >
      <h3 className="font-semibold text-lg mb-2">{task.title}</h3>
      {task.description && (
        <p className="text-gray-600 text-sm mb-3">{task.description}</p>
      )}
      <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
        <span
          className={`px-2 py-1 rounded-full ${
            task.completed
              ? "bg-green-100 text-green-800"
              : "bg-yellow-100 text-yellow-800"
          }`}
        >
          {task.completed ? "Completed" : "Pending"}
        </span>
        <span>{new Date(task.created_at).toLocaleDateString()}</span>
      </div>

      <div className="flex space-x-2">
        <button
          onClick={() => setIsEditing(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
        >
          Edit
        </button>

        {!showConfirm ? (
          <button
            onClick={() => setShowConfirm(true)}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
          >
            Delete
          </button>
        ) : (
          <div className="flex space-x-1">
            <button
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded text-xs"
            >
              Confirm
            </button>
            <button
              onClick={() => setShowConfirm(false)}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-2 py-1 rounded text-xs"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskItem;
