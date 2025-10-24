import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="w-full bg-gray-900 text-white p-4">
      <div className="container" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <Link to="/" className="brand text-lg font-bold">RepairApp</Link>
        <nav className="nav-links">
          <Link to="/" style={{marginLeft: 12}}>Home</Link>
          <Link to="/detect" style={{marginLeft: 12}}>Detect</Link>
          <Link to="/repairs" style={{marginLeft: 12}}>Repairs</Link>
          <Link to="/book" style={{marginLeft: 12}}>Book</Link>
        </nav>
      </div>
    </header>
  )
}
