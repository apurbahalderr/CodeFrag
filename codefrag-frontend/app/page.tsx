'use client';

import { useEffect, useState } from 'react';
import {apiFetch} from "@/lib/api";

export default function Home() {
  const [status, setStatus] = useState('Loading...');

  useEffect(() => {
    apiFetch('/api/health')
      .then((data) => setStatus(data.message))
      .catch(() => setStatus('Could not reach backend'));
  }, []);

  return (
    <main style={{ padding: '2rem' }}>
      <h1>CodeFrag</h1>
      <p>Backend status: {status}</p>
    </main>
  );
}