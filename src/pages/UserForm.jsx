import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createUser, fetchUser, updateUser } from "../api/usersApi";
import Spinner from "../components/Spinner";

export default function UserForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetchUser(id);
        setForm({
          name: res.data.name || "",
          email: res.data.email || "",
          phone: res.data.phone || "",
        });
      } catch (err) {
        setError("Failed to load user.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleChange = (e) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (id) {
        // simulate update
        const res = await updateUser(id, form);
        alert("User updated (simulated).");
        navigate("/");
      } else {
        const res = await createUser(form);
        alert("User created (simulated).");
        navigate("/");
      }
    } catch (err) {
      setError("Request failed.");
      console.error(err);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="bg-white p-6 rounded shadow">
      <h3 className="text-lg font-semibold mb-4">{id ? "Edit User" : "Create User"}</h3>

      {error && <div className="text-red-600 mb-3">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-sm">Name</label>
          <input name="name" value={form.name} onChange={handleChange}
            className="w-full border p-2 rounded" required />
        </div>

        <div>
          <label className="block text-sm">Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange}
            className="w-full border p-2 rounded" required />
        </div>

        <div>
          <label className="block text-sm">Phone</label>
          <input name="phone" value={form.phone} onChange={handleChange}
            className="w-full border p-2 rounded" />
        </div>

        <div className="flex gap-2">
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
            {id ? "Save" : "Create"}
          </button>
          <button type="button" onClick={() => navigate(-1)} className="px-4 py-2 border rounded">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
