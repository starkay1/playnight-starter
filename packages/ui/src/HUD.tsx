import React from 'react'
export type HUDProps = { avatar:string; level:number; xp:number; points:number; offline?:boolean }
export const HUD: React.FC<HUDProps> = ({avatar, level, xp, points, offline}) => (
  <div className="flex items-center gap-3 p-4 rounded-2xl" style={{background:'var(--pn-card)'}}>
    <img src={avatar} className="w-12 h-12 rounded-full" />
    <div className="flex-1">
      <div className="text-sm opacity-80">Lv.{level}</div>
      <div className="h-2 bg-black/30 rounded-full overflow-hidden">
        <div className="h-2 transition-all" style={{width:`${xp}%`, background:'var(--pn-primary)'}}/>
      </div>
    </div>
    <div className="text-xl font-bold tabular-nums">{points}</div>
    {offline ? <span className="text-yellow-300">Offline</span> : null}
  </div>
)
