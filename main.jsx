import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Builder from './pages/Builder'
import Preview from './pages/Preview'
import './index.css'

function App(){
  return (
    <BrowserRouter>
      <div className="p-4">
        <nav className="mb-4">
          <Link to="/" className="mr-4">Builder</Link>
          <Link to="/preview">Preview</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Builder/>}/>
          <Route path="/preview/:id?" element={<Preview/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)
