import React, { useEffect, useState } from 'react';
import API from '../api';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function FormsList(){
  const [forms, setForms] = useState([]);
  useEffect(()=>{ API.get('/forms').then(r=>setForms(r.data)).catch(()=>setForms([])); },[]);

  return (
    <div>
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Available Feedback Forms</h1>
          <p className="text-gray-500">Choose a form and share your feedback — it only takes a minute.</p>
        </div>
        <Link to="/admin/create" className="bg-gradient-to-r from-primary to-indigo-500 text-white px-4 py-2 rounded-lg shadow hover:opacity-95">Create Form</Link>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {forms.map(f=> (
          <motion.div key={f.id} className="card" whileHover={{ y: -6 }}>
            <h3 className="text-lg font-semibold mb-1">{f.title}</h3>
            <p className="text-sm text-gray-500 mb-4">{f.description || 'No description'}</p>
            <div className="flex items-center justify-between">
              <Link to={`/form/${f.id}`} className="text-primary font-medium">Give Feedback →</Link>
              <div className="text-xs text-gray-400">ID {f.id}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
