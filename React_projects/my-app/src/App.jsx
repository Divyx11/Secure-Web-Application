import { useState } from 'react'

import './App.css'
import { NavBar } from './components/Navbar'
import { Footer } from './components/Footer'
import Form from './components/Form';

function App() {

  return (
    <>
      <NavBar />
      <Form />
      <Footer />
    </>
  )
}

export default App
