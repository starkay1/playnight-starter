import React from 'react'
export const Leaderboard: React.FC<{rows:{name:string;score:number}[]}> = ({rows}) => (
  <div className="space-y-2">
    {rows.map((r,i)=>(
      <div key={i} className="flex items-center justify-between p-3 rounded-xl" style={{background:'var(--pn-card)'}}>
        <div className="flex items-center gap-3">
          <div className="w-6 text-right">{i+1}</div>
          <div className="font-medium">{r.name}</div>
        </div>
        <div className="tabular-nums">{r.score}</div>
      </div>
    ))}
  </div>
)
