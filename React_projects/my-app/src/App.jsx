import { useState } from 'react'

import './App.css'
import { NavBar } from './components/Navbar'
import { Footer } from './components/Footer'
import Form from './components/Form';

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [date, setDate] = useState("");
  const [gender, setGender] = useState("");
  const [terms, setTerms] = useState(false);

  return (
    <>
      <NavBar />
      <Form/>  
      <Footer />
    </>
  )
}

export default App
