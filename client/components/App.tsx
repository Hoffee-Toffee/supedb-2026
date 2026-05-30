import { Outlet } from 'react-router-dom'
import '../styles/app.scss'

export default function App() {
  return (
    <div className="app-shell">
      <Outlet />
    </div>
  )
}