import { useState } from 'react'

import './App.css'
import { NavBar } from './components/Navbar'
import { Footer } from './components/Footer'
import Form from './components/Form';
import Dashboard from './components/Dashboard';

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
      {!isForm ?
        <Form handleLogin={handleLogin} />
        : <Dashboard formData={formData} />
      }
      <Footer />
    </>
  )
}

export default App
