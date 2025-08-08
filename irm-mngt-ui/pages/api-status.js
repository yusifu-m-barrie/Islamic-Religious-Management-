import { useEffect, useState } from 'react';

export default function ApiStatus() {
  const [status, setStatus] = useState('checking...');
  const [url, setUrl] = useState(process.env.NEXT_PUBLIC_API_URL);

  useEffect(() => {
    const check = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/ping`);
        if (!res.ok) throw new Error('Bad response');
        const data = await res.json().catch(() => ({}));
        setStatus('OK');
      } catch (e) {
        setStatus('FAILED');
      }
    };
    check();
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>API Status</h1>
      <p>Backend: <code>{url}</code></p>
      <p>Status: <b>{status}</b></p>
      <p>Set <code>NEXT_PUBLIC_API_URL</code> in Netlify environment variables.</p>
    </div>
  );
}
