import { HUD } from '@playnight/ui'
import { tokens } from '@playnight/config'
export default function App(){
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">PlayNight · console</h1>
      <HUD avatar="https://placehold.co/80x80" level={3} xp={42} points={1280} offline={false} />
      <div className="opacity-70 mt-4 text-sm">Starter page for console. Replace with real routes.</div>
    </div>
  )
}
