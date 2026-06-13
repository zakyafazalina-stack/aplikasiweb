import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Students() {
  const [students, setStudents] = useState<any[]>([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('/api/students', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => setStudents(r.data))
      .catch(() => setStudents([]));
  }, []);

  return (
    <div>
      <h2>Daftar Siswa</h2>
      <ul>
        {students.map(s => (
          <li key={s.id}>{s.nisn} - {s.name} ({s.klass})</li>
        ))}
      </ul>
    </div>
  );
}
