import React, { useEffect, useState } from 'react';
import API from '../api';
import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

export default function Analytics() {
  const [forms, setForms] = useState([]);
  const [selected, setSelected] = useState(null);
  const [agg, setAgg] = useState(null);

  useEffect(() => {
    API.get('/forms')
      .then((r) => setForms(r.data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (selected) {
      API.get(`/responses/analytics/${selected}`)
        .then((r) => setAgg(r.data))
        .catch(() => setAgg(null));
    }
  }, [selected]);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Analytics Dashboard</h2>
        <select
          onChange={(e) => setSelected(e.target.value)}
          className="p-2 rounded-lg border"
        >
          <option value="">Select a feedback form</option>
          {forms.map((f) => (
            <option key={f.id} value={f.id}>
              {f.title}
            </option>
          ))}
        </select>
      </div>

      {!agg && (
        <div className="text-gray-500 text-center py-10">
          Select a form above to view analytics
        </div>
      )}

      {agg && (
        <div>
          <div className="text-sm text-gray-500 mb-4">
            Total Responses: <b>{agg.totalResponses}</b>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.values(agg.fields).map((f, idx) => {
              const labels = Object.keys(f.counts);
              const data = Object.values(f.counts);
              const total = data.reduce((a, b) => a + b, 0);

              const chartData = {
                labels: labels.map(
                  (label) => `${label} (${((f.counts[label] / total) * 100).toFixed(1)}%)`
                ),
                datasets: [
                  {
                    label: f.label,
                    data,
                    backgroundColor: [
                      '#60a5fa',
                      '#34d399',
                      '#fbbf24',
                      '#f87171',
                      '#a78bfa',
                    ],
                    borderWidth: 1,
                  },
                ],
              };

              return (
                <div key={idx} className="card">
                  <h3 className="font-semibold mb-3">{f.label}</h3>

                  {/* Pie chart for everything categorical */}
                  <div style={{ height: 260 }}>
                    <Pie data={chartData} />
                  </div>

                  {/* Optional: Show raw data below the chart */}
                  <ul className="mt-3 text-sm text-gray-600">
                    {labels.map((l, i) => (
                      <li key={i}>
                        {l}: <b>{f.counts[l]}</b> responses
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
