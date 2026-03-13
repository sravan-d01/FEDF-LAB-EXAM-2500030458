import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './Home'
import EmployeeRegistration from './EmployeeRegistration'
import DisplayEmployees from './DisplayEmployees'
import Api from './Api'
import './navbar.css'

export default function MainNavBar() {
  return (
    <div>
        <nav className='navbar' >
            <Link to="/" >Home</Link>
            <Link to="/registration" >Employee Registration</Link>
            <Link to="/display" >Display Employees</Link>
            <Link to="/api" >Api Data</Link>
        </nav>
        
        <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/registration' element={<EmployeeRegistration/>} />
            <Route path='/display' element={<DisplayEmployees/>} />
            <Route path='/api' element={<Api/>} />
        </Routes>
    </div>
  )
}