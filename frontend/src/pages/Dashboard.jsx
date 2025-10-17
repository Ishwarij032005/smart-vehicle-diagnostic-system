import React, { useState } from 'react';
import axios from 'axios';

function dummyPredict(sensors){
  // simple frontend "model": if avg temp>100 -> Overheating, voltage<11 -> Low Battery
  if (!sensors || sensors.length===0) return 'No Data';
  const avgTemp = sensors.reduce((s,it)=>s+(it.temp||0),0)/sensors.length;
  const avgVoltage = sensors.reduce((s,it)=>s+(it.voltage||0),0)/sensors.length;
  if (avgTemp>100) return 'Overheating';
  if (avgVoltage<11) return 'Low Battery / Alternator Issue';
  return 'Normal';
}

export default function Dashboard(){
  const [sensorsText, setSensorsText] = useState('');
  const [prediction, setPrediction] = useState('');
  const [reports, setReports] = useState([]);
  const token = localStorage.getItem('token');

  const parseSensors = (txt) => {
    // expect CSV lines: timestamp,speed,rpm,temp,voltage,noise
    const lines = txt.split('\n').map(l=>l.trim()).filter(Boolean);
    return lines.map(l=>{
      const [timestamp,speed,rpm,temp,voltage,noise] = l.split(',').map(x=>x?.trim());
      return { timestamp: timestamp?new Date(timestamp):new Date(), speed: Number(speed)||0, rpm: Number(rpm)||0, temp: Number(temp)||0, voltage: Number(voltage)||0, noiseLevel: Number(noise)||0 };
    });
  };

  const runPredict = () => {
    const sensors = parseSensors(sensorsText);
    const pred = dummyPredict(sensors);
    setPrediction(pred);
  };

  const saveReport = async () => {
    const sensors = parseSensors(sensorsText);
    try {
      const res = await axios.post((import.meta.env.VITE_API_URL||'http://localhost:5001') + '/api/reports', { sensors, prediction }, { headers: { Authorization: 'Bearer ' + token }});
      alert('Saved report');
      loadReports();
    } catch (err) {
      alert('Save failed');
    }
  };

  const loadReports = async () => {
    try {
      const res = await axios.get((import.meta.env.VITE_API_URL||'http://localhost:5001') + '/api/reports', { headers: { Authorization: 'Bearer ' + token }});
      setReports(res.data);
    } catch (err) {
      alert('Load failed');
    }
  };

  return (
    <div className="container py-8">
      <h2 className="text-xl font-bold mb-4">Dashboard</h2>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded">
          <h3 className="font-semibold">Sensor Input (CSV)</h3>
          <p className="text-sm text-gray-500">Format: timestamp,speed,rpm,temp,voltage,noiseLevel</p>
          <textarea value={sensorsText} onChange={e=>setSensorsText(e.target.value)} className="w-full border p-2 h-40" placeholder="2025-10-17T10:00:00Z,60,3000,95,12.5,30"></textarea>
          <div className="mt-2 flex gap-2">
            <button onClick={runPredict} className="bg-indigo-600 text-white px-3 py-1 rounded">Run Prediction</button>
            <button onClick={saveReport} className="bg-green-600 text-white px-3 py-1 rounded">Save Report</button>
            <button onClick={loadReports} className="bg-gray-200 px-3 py-1 rounded">Load Reports</button>
          </div>
          <div className="mt-3">
            <div className="font-medium">Prediction: <span className="text-indigo-600">{prediction}</span></div>
          </div>
        </div>

        <div className="bg-white p-4 rounded">
          <h3 className="font-semibold">Reports</h3>
          {reports.length===0 ? <div className="text-sm text-gray-500">No reports loaded</div> : reports.map(r=>(
            <div key={r._id} className="border-b py-2">
              <div className="font-medium">Prediction: {r.prediction}</div>
              <div className="text-xs text-gray-500">Created: {new Date(r.createdAt).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
