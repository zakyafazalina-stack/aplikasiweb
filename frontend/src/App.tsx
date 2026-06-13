import React from 'react';
import { Outlet } from 'react-router-dom';

export default function App() {
  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif', padding: 20 }}>
      <h1>SIMS SMA Negeri 1</h1>
      <Outlet />
    </div>
  );
}
