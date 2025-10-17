import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [form, setForm] = useState({ name:'', email:'', password:''});
  const nav = useNavigate();
  const submit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post((import.meta.env.VITE_API_URL||'http://localhost:5001') + '/api/auth/register', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      nav('/dashboard');
    } catch (err) {
      alert('Register failed');
    }
  };
  return (
    <div className="container py-8 max-w-md">
      <h2 className="text-xl font-bold mb-4">Register</h2>
      <form onSubmit={submit} className="space-y-3 bg-white p-4 rounded">
        <input className="w-full border p-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <input className="w-full border p-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        <input type="password" className="w-full border p-2" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
        <button className="bg-indigo-600 text-white px-4 py-2 rounded">Register</button>
      </form>
    </div>
  );
}
