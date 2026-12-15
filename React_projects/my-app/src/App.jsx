import { useState } from 'react'

import './App.css'
import { Footer } from './components/Footer'
import Dashboard from './components/Dashboard';
import Register from './components/Register';
import Login from './components/Login';
import { NavBar } from './components/Navbar';
import { Route, Routes } from 'react-router';

function App() {
  const [isForm, setIsForm] = useState(true)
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
        <Route path='/login' element={<Login onLogin={handleLogin} />} />
        
        <Route path='/dashboard' element={<Dashboard />} />

      </Routes>
      <Footer />
    </>
  )
}

export default App
