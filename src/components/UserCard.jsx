import React from "react";
import { Link } from "react-router-dom";

export default function UserCard({ user, onDelete }) {
  return (
    <div className="bg-white rounded shadow p-4 flex items-center justify-between">
      <div>
        <Link to={`/user/${user.id}`} className="font-medium hover:underline">
          {user.name}
        </Link>
        <div className="text-sm text-gray-600">{user.email} • {user.phone}</div>
      </div>

      <div className="space-x-2">
        <Link to={`/edit/${user.id}`} className="text-sm px-3 py-1 border rounded hover:bg-gray-50">Edit</Link>
        <button
          onClick={() => onDelete(user.id)}
          className="text-sm px-3 py-1 bg-red-500 text-white rounded cursor-pointer"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
