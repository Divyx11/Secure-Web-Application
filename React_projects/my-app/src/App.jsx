import { useState } from 'react'

import './App.css'
import { NavBar } from './components/Navbar'
import { Footer } from './components/Footer'
import Form from './components/Form';
import Dashboard from './components/Dashboard';

function App() {
  const [isForm, setIsForm] = useState(true)

  return (
    <>
      <NavBar />
      {isForm ?
        <Form setIsForm={setIsForm} />
        : <Dashboard />
      }
      <Footer />
    </>
  )
}

export default App
