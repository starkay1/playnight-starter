import React from 'react'
export const QuestCard: React.FC<{title:string; reward:number; progress:number; onDone?:()=>void}> = ({title,reward,progress,onDone}) => (
  <div className="p-4 rounded-2xl" style={{background:'var(--pn-card)'}}>
    <div className="font-medium mb-2">{title}</div>
    <div className="h-2 bg-black/30 rounded-full mb-3">
      <div className="h-2" style={{width:`${progress}%`, background:'var(--pn-success)'}}/>
    </div>
    <div className="flex items-center justify-between">
      <span className="opacity-80">+{reward}</span>
      <button className="px-3 py-2 rounded-xl text-white" style={{background:'var(--pn-primary)'}} onClick={onDone}>Done</button>
    </div>
  </div>
)
