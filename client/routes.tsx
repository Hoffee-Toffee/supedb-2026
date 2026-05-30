import { Route, createRoutesFromElements } from 'react-router-dom'
import App from './components/App.tsx'
import NotFound from './components/NotFound.tsx'

// TODO: import pages as they are built
// import Login from './components/login/Login.tsx'
// import Dashboard from './components/dashboard/Dashboard.tsx'

export default createRoutesFromElements(
  <>
    <Route path="/" element={<App />}>
      <Route index element={<div>SupeDB 2026 — coming soon</div>} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </>,
)
