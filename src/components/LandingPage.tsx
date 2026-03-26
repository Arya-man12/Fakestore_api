import React from 'react'
import { useNavigate } from 'react-router-dom'
const LandingPage = () => {
    const navigate=useNavigate()
  return (
    <div>
        <h1>Welcome to the Landing Page</h1>
        <p>This is the landing page of our store</p>
        <button onClick={()=> navigate('/login')}>Go to Login</button>
    <button onClick={() => navigate('/register')}>Register</button>
    </div>
  )
}

export default LandingPage