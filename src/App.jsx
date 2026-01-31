import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Education from './pages/Education'
import Projects from './pages/Projects'
import Experience from './pages/Experience'
import Publications from './pages/Publications'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Footer from './components/Footer'


function App() {
  const router = createBrowserRouter([
    {
      path:'/',
      element: <><Home/></>
    },
    {
      path: '/education',
      element: <><Navbar/><Education/></>
    },
    {
      path: '/projects',
      element: <><Navbar/><Projects/></>
    },
    {
      path: '/experience',
      element: <><Navbar/><Experience/></>
    },
    {
      path: '/publications',
      element: <><Navbar/><Publications/><Footer/></>
    },
  ])

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
