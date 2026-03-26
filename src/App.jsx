import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {Routes,Route,Link} from 'react-router-dom'

import About from './components/About'

import LoginForm from './components/LoginForm'
import Register from './components/Register'
import AddProduct from './components/AddProduct'
import ProductList from './components/ProductList'
import LandingPage from './components/LandingPage'

const DepartmentForm = () => <div>Department form placeholder</div>
const NotFound = () => <div>404 - Page Not Found</div>

function App() {
  return(
    <>
    <nav>
      <ul style={{backgroundColor:'grey', display: 'flex', gap: '1rem', listStyle: 'none', padding: 0, margin: 0 }}>
        <li><Link to='/'>Landing page</Link></li>
        <li><Link to='/about'>About</Link></li>
        <li><Link to='/login'>Login</Link></li>
        <li><Link to='/product'>Productlist</Link></li>
        <li><Link to='/addproduct'>Addproduct</Link></li>
      </ul>
    </nav>
     <Routes>
  <Route path='/' element={<LandingPage/>}/>

  <Route path='/about' element={<About/>}/>
  <Route path='/login'element={<LoginForm/>}/>
  <Route path='/register'element={<Register/>}/>
 
  <Route path='/skill'element={<DepartmentForm/>}/>
   <Route path='/product'element={<ProductList/>}/>
   <Route path='/addproduct'element={<AddProduct/>}/>
   
   <Route path='*'element={<NotFound/>}/>
 </Routes>
 </>
  )
}

export default App
