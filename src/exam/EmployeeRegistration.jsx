import React, { useState } from 'react'
import './registration.css'

export default function EmployeeRegistration() {

const [formData,setFormData] = useState({
    fullName:'',
    id:'',
    email:'',
    location:'',
    gender:'',
})

const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
}

const handleSubmit = (e) => {
    e.preventDefault();

    const existingRegistrations =
    JSON.parse(localStorage.getItem('employeeRegistrations')) || [];

    existingRegistrations.push(formData);

    localStorage.setItem('employeeRegistrations',
    JSON.stringify(existingRegistrations));

    alert('Registration submitted successfully and saved!');

    setFormData({
        fullName:'',
        id:'',
        email:'',
        location:'',
        gender:'',
    })
}

return (
    <div>
        <form onSubmit={handleSubmit}>

        <label>Enter Employee Name:</label>
        <input type='text' name="fullName" value={formData.fullName} onChange={handleChange} />
        
        <label>Enter Employee Id:</label>
        <input type='number' name="id" value={formData.id} onChange={handleChange} />

        < label>Enter Email:</label>
        <input type='email' name="email" value={formData.email} onChange={handleChange} />

        <label>Location:</label>
        <input type='text' name="location" value={formData.location} onChange={handleChange} />

        <label>Gender:</label>
        <select name="gender" value={formData.gender} onChange={handleChange}>
            <option>Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
        </select>

        <button type='submit'>Submit</button>

        </form>
    </div>
)
}