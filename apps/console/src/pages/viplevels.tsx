import React, { useEffect, useState } from 'react';

export default function Viplevels() {
  const [items, setItems] = useState<any[]>([]);
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState<number>(0);
  const [reward, setReward] = useState<number>(0);

  async function load(){
    const r = await fetch('http://localhost:3001/v1/viplevels/');
    const j = await r.json(); setItems(j.items||[]);
  }
  useEffect(() => { load(); }, []);

  async function create(){
    const body:any = { title, status, reward };
    await fetch('http://localhost:3001/v1/viplevels/', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) });
    setTitle(''); setStatus(0); setReward(0); load();
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Viplevel CRUD</h2>
      <div className="flex gap-2 items-center">
        <input placeholder="title" value={title} onChange={e=>setTitle(e.target.value)} className="border px-2 py-1" />
        <input placeholder="status" value={status} onChange={e=>setStatus(Number(e.target.value)||0)} className="border px-2 py-1 w-24" />
        <input placeholder="reward" value={reward} onChange={e=>setReward(Number(e.target.value)||0)} className="border px-2 py-1 w-24" />
        <button onClick={create} className="px-3 py-1 bg-blue-600 text-white rounded">Create</button>
      </div>
      <table className="min-w-full text-sm">
        <thead><tr><th className="text-left">ID</th><th className="text-left">Title</th><th className="text-left">Status</th><th className="text-left">Reward</th></tr></thead>
        <tbody>
          {items.map(it=> (
            <tr key={it.id}><td>{it.id}</td><td>{it.title}</td><td>{it.status}</td><td>{it.reward}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
