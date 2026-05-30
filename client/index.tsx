import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import routes from './routes'

const router = createBrowserRouter(routes, {
  basename: import.meta.env.BASE_URL,
})

const rootElement = document.getElementById('app')

if (rootElement) {
  createRoot(rootElement).render(<RouterProvider router={router} />)
} else {
  console.error('Root element not found')
}