import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from './components/Layout'

const page = (loader: () => Promise<{ default: React.ComponentType }>) => async () => ({
  Component: (await loader()).default,
})

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      HydrateFallback: () => null,
      children: [
        { index: true, lazy: page(() => import('./pages/Home')) },
        { path: 'solutions', lazy: page(() => import('./pages/Solutions')) },
        { path: 'solutions/:slug', lazy: page(() => import('./pages/SystemDetail')) },
        { path: 'technology', lazy: page(() => import('./pages/Technology')) },
        { path: 'projects', lazy: page(() => import('./pages/Projects')) },
        { path: 'projects/:slug', lazy: page(() => import('./pages/ProjectDetail')) },
        { path: 'process', lazy: page(() => import('./pages/Process')) },
        { path: 'about', lazy: page(() => import('./pages/About')) },
        { path: 'contact', lazy: page(() => import('./pages/Contact')) },
        { path: 'quote', lazy: page(() => import('./pages/Quote')) },
        { path: 'privacy', lazy: page(() => import('./pages/Privacy')) },
        { path: '*', lazy: page(() => import('./pages/NotFound')) },
      ],
    },
  ],
  { basename },
)

export default function App() {
  return <RouterProvider router={router} />
}
