import React from 'react';
import { Link } from 'react-router-dom';

export default function AdminHome(){
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Admin Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link to="/admin/create" className="card hover:shadow-lg">
          <h3 className="font-semibold">Create Feedback Form</h3>
          <p className="text-sm text-gray-500 mt-2">Build custom forms with multiple questions and field types.</p>
        </Link>

        <Link to="/admin/analytics" className="card hover:shadow-lg">
          <h3 className="font-semibold">Analytics</h3>
          <p className="text-sm text-gray-500 mt-2">View aggregated results and charts for each form.</p>
        </Link>
      </div>
    </div>
  )
}
