import { useState } from 'react'

import './App.css'
import { Footer } from './components/Footer'
import Dashboard from './components/Dashboard';
import Register from './components/Register';
import Login from './components/Login';
import { NavBar } from './components/Navbar';
import { Route, Routes } from 'react-router';
import ProtectedRoute from './components/ProtectedRoute';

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

        <Route element={<ProtectedRoute />} >
          <Route path='/dashboard' element={<Dashboard />} />
        </Route>

      </Routes>

      {/* <ProtectedRoute>
        <Route path='/dashboard' element={<Dashboard />} />
      </ProtectedRoute> */}

      <Footer />
    </>
  )
}

export default App
