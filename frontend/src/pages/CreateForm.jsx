import React, { useState } from 'react';
import API from '../api';
import { motion } from 'framer-motion';

const emptyField = (id)=> ({ id: String(id), label: '', type: 'text', options: [] });

export default function CreateForm(){
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [fields, setFields] = useState([emptyField(1)]);
  const [saving, setSaving] = useState(false);

  const addField = ()=> setFields(s=>[...s, emptyField(s.length+1)]);
  const updateField = (idx, key, val)=>{
    const copy = [...fields]; copy[idx][key]=val; setFields(copy);
  }
  const removeField = (idx)=> setFields(s=>s.filter((_,i)=>i!==idx));

  const save = async ()=>{
    if(!title) return alert('Please add a title');
    setSaving(true);
    try{
      await API.post('/forms', { title, description: desc, fields });
      alert('Form created');
      setTitle(''); setDesc(''); setFields([emptyField(1)]);
    }catch(e){ console.error(e); alert('Failed to create'); }
    setSaving(false);
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Create Feedback Form</h2>

      <div className="card mb-6">
        <label className="text-sm text-gray-600">Title</label>
        <input value={title} onChange={e=>setTitle(e.target.value)} className="mt-2 w-full p-3 rounded-lg border" placeholder="E.g. Course Feedback" />

        <label className="text-sm text-gray-600 mt-4">Description</label>
        <textarea value={desc} onChange={e=>setDesc(e.target.value)} className="mt-2 w-full p-3 rounded-lg border" rows={3} placeholder="Optional short description" />
      </div>

      <div className="space-y-4">
        {fields.map((f, idx)=> (
          <motion.div key={f.id} className="card flex flex-col" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex justify-between items-start">
              <div>
                <label className="text-sm text-gray-600">Question label</label>
                <input value={f.label} onChange={e=>updateField(idx,'label',e.target.value)} className="mt-2 w-full p-3 rounded-lg border" placeholder="E.g. Rate the instructor" />
              </div>

              <div className="ml-4">
                <label className="text-sm text-gray-600">Type</label>
                <select value={f.type} onChange={e=>updateField(idx,'type',e.target.value)} className="block mt-2 p-2 rounded-lg border">
                  <option value="text">Text</option>
                  <option value="rating">Rating (1-5)</option>
                  <option value="select">Select (options)</option>
                </select>
              </div>
            </div>

            {f.type==='select' && (
              <div className="mt-4">
                <label className="text-sm text-gray-600">Options (comma separated)</label>
                <input value={f.options.join(',')} onChange={e=>updateField(idx,'options',e.target.value.split(',').map(s=>s.trim()))} className="mt-2 w-full p-3 rounded-lg border" placeholder="Good, Average, Poor" />
              </div>
            )}

            <div className="flex items-center justify-end gap-3 mt-4">
              <button onClick={()=>removeField(idx)} className="text-red-500 text-sm">Remove</button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center gap-4 mt-6">
        <button onClick={addField} className="px-4 py-2 bg-white border rounded-lg">+ Add Question</button>
        <button onClick={save} disabled={saving} className="px-6 py-2 bg-gradient-to-r from-primary to-indigo-500 text-white rounded-lg shadow">{saving? 'Saving...' : 'Create Form'}</button>
      </div>
    </div>
  )
}
