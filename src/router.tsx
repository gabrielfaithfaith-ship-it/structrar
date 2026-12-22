import { createBrowserRouter } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Home } from './pages/Home'
import { Platform } from './pages/Platform'
import { Solutions } from './pages/Solutions'
import { Workspace } from './pages/Workspace'
import { Plans } from './pages/Plans'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Privacy } from './pages/Privacy'
import { Terms } from './pages/Terms'
import { NotFound } from './pages/NotFound'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'platform', element: <Platform /> },
      { path: 'solutions', element: <Solutions /> },
      { path: 'workspace', element: <Workspace /> },
      { path: 'plans', element: <Plans /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
      { path: 'privacy', element: <Privacy /> },
      { path: 'terms', element: <Terms /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
