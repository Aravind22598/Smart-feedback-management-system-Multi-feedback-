import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api';

export default function FeedbackForm(){
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(()=>{ API.get(`/forms/${id}`).then(r=>setForm(r.data)).catch(()=>{}); },[id]);

  const onChange = (fieldId, v)=> setAnswers(a=>({ ...a, [fieldId]: v }));

  const submit = async ()=>{
    setSubmitting(true);
    try{
      await API.post(`/responses/${id}`, { answers });
      alert('Thanks for your feedback!');
      setAnswers({});
    }catch(e){ console.error(e); alert('Failed to submit'); }
    setSubmitting(false);
  }

  if(!form) return <div className="text-center py-20 text-gray-500">Loading form...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card mb-6">
        <h2 className="text-xl font-semibold">{form.title}</h2>
        <p className="text-gray-500 mt-1">{form.description}</p>
      </div>

      <div className="space-y-4">
        {form.fields.map(f=> (
          <div key={f.id} className="card">
            <label className="font-medium">{f.label}</label>
            <div className="mt-3">
              {f.type==='text' && (
                <input value={answers[f.id]||''} onChange={e=>onChange(f.id, e.target.value)} className="w-full p-3 rounded-lg border" />
              )}

              {f.type==='rating' && (
                <select value={answers[f.id]||'5'} onChange={e=>onChange(f.id, e.target.value)} className="p-2 rounded-lg border">
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                </select>
              )}

              {f.type==='select' && (
                <select value={answers[f.id]|| (f.options[0]||'')} onChange={e=>onChange(f.id, e.target.value)} className="p-2 rounded-lg border">
                  {f.options.map((o, idx)=> <option key={idx} value={o}>{o}</option>)}
                </select>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end mt-6">
        <button onClick={submit} disabled={submitting} className="px-6 py-2 bg-gradient-to-r from-primary to-indigo-500 text-white rounded-lg shadow">{submitting? 'Submitting...' : 'Submit Feedback'}</button>
      </div>
    </div>
  )
}
