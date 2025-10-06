'use client';
import { useState } from 'react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<null | 'sent' | 'error'>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sent');
    setName(''); setEmail(''); setMessage('');
  };

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold">Contact</h1>
      <form onSubmit={submit} className="mt-6 space-y-4 bg-white p-6 rounded-lg shadow-sm">
        <label className="block">
          <div className="text-sm">Name</div>
          <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2" required />
        </label>
        <label className="block">
          <div className="text-sm">Email</div>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2" required />
        </label>
        <label className="block">
          <div className="text-sm">Message</div>
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2" rows={5} required />
        </label>
        <div className="flex items-center justify-between">
          <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 text-white">Send</button>
          {status === 'sent' && <span className="text-green-600">Message sent (demo)</span>}
        </div>
      </form>
    </div>
  );
}
