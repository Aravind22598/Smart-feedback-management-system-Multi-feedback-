import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import FormsList from './pages/FormsList';
import CreateForm from './pages/CreateForm';
import FeedbackForm from './pages/FeedbackForm';
import Analytics from './pages/Analytics';
import AdminHome from './pages/AdminHome';
import { Home, BarChart2 } from 'lucide-react';  // ✅ correct icon name

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Tailwind test heading */}
     <h1 className="text-5xl font-extrabold text-center mt-10 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
  Smart Feedback Management System
</h1>
<p className="text-center text-gray-600 mt-2 text-lg">
  Powered by React · Express · MySQL
</p>
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-indigo-400 flex items-center justify-center text-white font-bold">
            SF
          </div>
          <div>
            <div className="text-lg font-semibold">Smart Feedback</div>
            <div className="text-xs text-gray-500">Clean · Fast · Insightful</div>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          {/* ✅ Changed House → Home */}
          <Link
            to="/"
            className="text-sm text-gray-700 hover:text-primary flex items-center gap-2"
          >
            <Home size={16} /> Home
          </Link>

          <Link to="/admin" className="text-sm text-gray-700 hover:text-primary">
            Admin
          </Link>

          <Link
            to="/admin/analytics"
            className="text-sm text-gray-700 hover:text-primary flex items-center gap-2"
          >
            <BarChart2 size={16} /> Analytics
          </Link>
        </div>
      </nav>

      {/* Routes */}
      <main className="p-8">
        <Routes>
          <Route path="/" element={<FormsList />} />
          <Route path="/form/:id" element={<FeedbackForm />} />
          <Route path="/admin" element={<AdminHome />} />
          <Route path="/admin/create" element={<CreateForm />} />
          <Route path="/admin/analytics" element={<Analytics />} />
        </Routes>
      </main>
    </div>
  );
}
