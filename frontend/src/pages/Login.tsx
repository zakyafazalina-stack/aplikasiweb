import React, { useState } from 'react';
import axios from 'axios';

export default function Login() {
  const [email, setEmail] = useState('admin@sma1.edu');
  const [password, setPassword] = useState('admin123');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      alert('Login sukses — token: ' + res.data.token.slice(0,20) + '...');
      localStorage.setItem('token', res.data.token);
    } catch (err: any) {
      alert(err?.response?.data?.error || 'Login error');
    }
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: 400 }}>
      <div>
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <button type="submit">Login</button>
    </form>
  );
}
