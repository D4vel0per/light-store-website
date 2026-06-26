import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppLayout from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import HomeLayout from './Home.tsx'

const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    children: [
      { 
        index: true, Component: HomeLayout
      }
    ]
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
