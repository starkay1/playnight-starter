import { useState } from 'react'
export type Quest = { id:string; title:string; reward:number; progress:number }
export function useQuest(){ const [list,setList]=useState<Quest[]>([]); return {list,setList} }