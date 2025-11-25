import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchUser } from "../api/usersApi";
import Spinner from "../components/Spinner";

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true); setError("");
      try {
        const res = await fetchUser(id);
        setUser(res.data);
      } catch (err) {
        setError("Failed to load user.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <div className="text-red-600">{error}</div>;
  if (!user) return null;

  return (
    <div className="bg-white p-6 rounded shadow">
      <h3 className="text-lg font-semibold">{user.name}</h3>
      <p className="text-sm text-gray-600">{user.email}</p>
      <p className="text-sm text-gray-600">{user.phone}</p>
      <p className="mt-3 text-sm"><strong>Company:</strong> {user.company?.name}</p>
      <div className="mt-4">
        <Link to={`/edit/${user.id}`} className="px-3 py-1 border rounded">Edit</Link>
      </div>
    </div>
  );
}
