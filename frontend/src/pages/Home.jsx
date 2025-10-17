import React from 'react';
import { Link } from 'react-router-dom';

export default function Home(){
  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-4">Smart Vehicle Diagnostic System</h1>
      <p className="text-gray-700">Upload sensor samples or enter live readings to detect common vehicle faults using a lightweight ML model.</p>
      <div className="mt-6">
        <Link to="/register" className="bg-indigo-600 text-white px-4 py-2 rounded">Get started</Link>
      </div>
    </div>
  );
}
