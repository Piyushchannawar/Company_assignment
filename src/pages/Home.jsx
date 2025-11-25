import React, { useEffect, useState } from "react";
import { fetchUsers, deleteUser } from "../api/usersApi";
import UserCard from "../components/UserCard";
import Spinner from "../components/Spinner";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetchUsers();
      setUsers(res.data);
    } catch (err) {
      setError("Failed to fetch users. Try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    // optimistic UI: remove locally first
    const confirmed = confirm("Are you sure you want to delete this user?");
    if (!confirmed) return;

    const previous = users;
    setUsers(users.filter((u) => u.id !== id));

    try {
      await deleteUser(id);
      // JSONPlaceholder returns a successful response but doesn't actually delete; that's fine for simulation
      alert("User deleted (simulated).");
    } catch (err) {
      setUsers(previous); // revert
      alert("Delete failed.");
      console.error(err);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Users</h2>
        <button onClick={load} className="text-sm px-3 py-1 border rounded cursor-pointer">Refresh</button>
      </div>

      {loading && <Spinner />}

      {error && <div className="text-red-600">{error}</div>}

      <div className="space-y-3">
        {users.map((user) => (
          <UserCard key={user.id} user={user} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}
