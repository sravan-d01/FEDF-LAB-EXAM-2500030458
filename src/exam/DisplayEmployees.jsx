import React, { useEffect, useState } from 'react'

export default function DisplayEmployees() {

const [employees,setEmployees] = useState([])

    useEffect(() => {

        const storedemployees = JSON.parse(localStorage.getItem('employeeRegistrations')) || [];

        setEmployees(storedemployees)

    },[])

return (
    <div>

        {employees.length === 0 ? (
        <b>No Employee Registered</b>
        ) : (

            <table border={1} cellPadding={10} cellSpacing={5}>

                <tr>
                    <th>Employee Name</th>
                    <th>Employee id</th>
                    <th>Employee Email</th>
                    <th>Employee Location</th>
                    <th>Employee Gender</th>
                </tr>

                {employees.map((employee,index) => (

                    <tr key={index}>
                        <td>{employee.fullName}</td>
                        <td>{employee.id}</td>
                        <td>{employee.email}</td>
                        <td>{employee.location}</td>
                        <td>{employee.gender}</td>
                     </tr>
                ))}

            </table>
        )}
    </div>
)}