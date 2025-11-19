import { useState } from 'react'
import reactLogo from './assets/logo.png'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './pages/Home'
import ChooseRoom from './pages/ChooseRoom'
import { Routes, Route } from 'react-router-dom'

function App() {

  return (
    <div className='body'>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/choose-room" element={<ChooseRoom />} />
      </Routes>
    </div>
  )
}

export default App
