import axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function Api() {
    const [data,setData] = useState([])
    const [error,setError] = useState("")

    const displayData = async () => {
    try{
        const response = await axios.get("https://dummy-json.mock.beeceptor.com/companies")
        setData(response.data)
    }
    catch(error)
    {
        setError(error.message)
    }
   }

   useEffect(() => {
    displayData()
   },[]);

  return (
    <div>
        {
        error? <b>{error}</b> : data.length == 0 ? <b>NO DATA FOUND</b> :
        <table border={1} cellPadding={10} cellSpacing={5}>
            <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Address</th>
                <th>Country</th>
            </tr>
            {
                data.map((value,index) => (
                    <tr key={index}>
                        <td>{value.id}</td>
                        <td>{value.name}</td>
                        <td>{value.address}</td>
                        <td>{value.country}</td>

                    </tr>
                ))
            }
        </table>
    }
    </div>
  )
}