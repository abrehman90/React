import React from 'react'
import { useParams } from 'react-router-dom'

const alUsers = [
    {id: 1, name: "Abdul", class_name: "Dev"},
    {id: 2, name: "Abc", class_name: "Peak"},
    {id: 3, name: "Asd", class_name: "Dev"},
    {id: 4, name: "Qwer", class_name: "Peak"}
]

function User() {
    const { identifer } = useParams()
    const user = alUsers.find(
        (u) => u.id === Number(identifer)
    )

    if (!user) {
        return <h1> User not found</h1>
    }

  return (
    <>
    <h1>User Data</h1>
    <p><strong>User ID:</strong>{user.id}</p>
    <p><strong>User Name:</strong>{user.name}</p>
    <p><strong>User Class:</strong>{user.class_name}</p>
    </>
  )
}

export default User