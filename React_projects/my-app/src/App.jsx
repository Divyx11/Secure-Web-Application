import { useState } from 'react'

import './App.css'
import { Footer } from './components/Footer'
import Dashboard from './components/Dashboard';
import Register from './components/Register';
import Login from './components/Login';
import { NavBar } from './components/Navbar';
import { Route, Routes } from 'react-router';
import ProtectedRoute from './components/ProtectedRoute';
import RoleBasedRoute from './components/RoleBasedRoute';
import AdminDashboard from './components/AdminDashboard';
import Unautorised from './components/Unautorised';

function App() {
  const [isForm, setIsForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    date: "",
    gender: "",
    terms: false
  })

  const handleLogin = (formData) => {

    setFormData(formData);
    setIsForm(false);

  }

  return (
    <>
      <NavBar />
      <Routes>

        <Route path='/register' element={<Register onLogin={handleLogin} />} />
        <Route path='/' element={<Login />} />
        <Route path='/unauthorised' element={<Unautorised />} />

        <Route element={<ProtectedRoute />} allowedRoutes >
          <Route element={<RoleBasedRoute />}>
            <Route path='/admin-dashboard' element={<AdminDashboard />} />
          </Route>
          <Route path='/dashboard' element={<Dashboard />} />
        </Route>

      </Routes>

      <Footer />
    </>
  )
}

export default App