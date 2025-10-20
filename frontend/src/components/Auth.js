import React, { useState } from 'react';
import api from '../utils/api';

export default function Auth({ onLogin }) {
  const [show, setShow] = useState(false);
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name:'', email:'', password:'' });

  async function submit(e){
    e.preventDefault();
    try {
      if(mode==='login'){
        const res = await api.post('/auth/login', { email: form.email, password: form.password });
        localStorage.setItem('token', res.data.token);
        onLogin(res.data.user);
        alert('Login sukses');
      } else {
        const res = await api.post('/auth/register', { name: form.name, email: form.email, password: form.password });
        localStorage.setItem('token', res.data.token);
        onLogin(res.data.user);
        alert('Register sukses');
      }
      setShow(false);
    } catch (err) {
      alert('Auth gagal');
      console.error(err);
    }
  }

  if(!show) return <div style={{position:'fixed',right:20,top:100}}><button className="ghost" onClick={()=>setShow(true)}>Masuk / Daftar</button></div>;

  return (
    <div style={{position:'fixed',right:20,top:80,zIndex:80,background:'#fff',padding:12,borderRadius:8,boxShadow:'0 10px 30px rgba(0,0,0,0.12)'}}>
      <div style={{display:'flex',gap:8,marginBottom:8}}>
        <button className={mode==='login'?'ghost':''} onClick={()=>setMode('login')}>Login</button>
        <button className={mode==='register'?'ghost':''} onClick={()=>setMode('register')}>Register</button>
      </div>
      <form onSubmit={submit}>
        {mode==='register' && <input placeholder='Nama' value={form.name} onChange={e=>setForm({...form,name:e.target.value})} style={{display:'block',marginBottom:8,padding:8}} required />}
        <input placeholder='Email' value={form.email} onChange={e=>setForm({...form,email:e.target.value})} style={{display:'block',marginBottom:8,padding:8}} required />
        <input type='password' placeholder='Password' value={form.password} onChange={e=>setForm({...form,password:e.target.value})} style={{display:'block',marginBottom:8,padding:8}} required />
        <div style={{display:'flex',gap:8}}>
          <button className="primary" type="submit">{mode==='login'?'Login':'Register'}</button>
          <button type="button" className="ghost" onClick={()=>setShow(false)}>Tutup</button>
        </div>
      </form>
    </div>
  );
}
