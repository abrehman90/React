import React from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import User from './pages/User'
import UserList from './pages/UserList'

const router = createBrowserRouter([
  {
    path: "/",
    element: <><Navbar/><Home/></>
  },
  {
    path: "/about",
    element: <><Navbar/><About/></>
  },
  {
    path: "/contact",
    element: <><Navbar/><Contact/></>
  },
  {
    path: "/contact/:identifer",
    element: <><Navbar/><User/></>
  }
  ,
  {
    path: "/user",
    element: <><Navbar/><UserList/></>
  }
])

function App() {
  return (
    <RouterProvider router={router}/>
  )
}

export default App