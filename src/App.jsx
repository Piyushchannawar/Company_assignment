import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import UserDetail from "./pages/UserDetail";
import UserForm from "./pages/UserForm";

export default function App() {
  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-gray-100 p-4">
      <header className="max-w-4xl mx-auto py-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">User Management</h1>
        <nav className="space-x-3">
          <Link to="/" className="text-sm hover:underline">Home</Link>
          <Link to="/create" className="text-sm bg-blue-600 text-white px-3 py-1 rounded">Create User</Link>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<UserForm />} />
          <Route path="/edit/:id" element={<UserForm />} />
          <Route path="/user/:id" element={<UserDetail />} />
        </Routes>
      </main>
    </div>
  );
}
