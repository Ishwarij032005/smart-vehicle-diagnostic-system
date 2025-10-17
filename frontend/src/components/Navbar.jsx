import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar(){
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  return (
    <header className="bg-white shadow">
      <div className="container py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-indigo-600">Smart Vehicle Diagnostic</Link>
        <nav className="space-x-4">
          <Link to="/dashboard" className="text-gray-700">Dashboard</Link>
          {user ? (
            <button onClick={() => { localStorage.removeItem('token'); localStorage.removeItem('user'); window.location='/' }} className="text-gray-700">Logout</button>
          ) : (
            <>
              <Link to="/login" className="text-gray-700">Login</Link>
              <Link to="/register" className="text-gray-700">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
