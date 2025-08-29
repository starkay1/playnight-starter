import { HUD } from '@playnight/ui'
import { tokens } from '@playnight/config'
import { Routes, Route, Link } from 'react-router-dom'
import Checkin from './pages/checkin'
import Tasks from './pages/tasks'
import Staff from './pages/staffs'
import Missions from './pages/missions'

function Home(){
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">PlayNight · console</h1>
      <HUD avatar="https://placehold.co/80x80" level={3} xp={42} points={1280} offline={false} />
      <div className="opacity-70 mt-4 text-sm">Starter page for console. Use the nav to explore.</div>
    </div>
  )
}

export default function App(){
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <nav className="flex gap-4 mb-6 text-blue-600 underline">
        <Link to="/">Home</Link>
        <Link to="/checkin">Check-in</Link>
        <Link to="/tasks">Tasks</Link>
        <Link to="/staffs">Staff</Link>
        <Link to="/missions">Missions</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/checkin" element={<Checkin />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/staffs" element={<Staff />} />
        <Route path="/missions" element={<Missions />} />
      </Routes>
    </div>
  )
}
