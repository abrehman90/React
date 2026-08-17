import React from 'react'
import { useSearchParams } from 'react-router-dom'

const alUsers = [
    {id: 1, name: "Abdul", class_name: "Dev"},
    {id: 2, name: "Abc", class_name: "Peak"},
    {id: 3, name: "Asd", class_name: "Dev"},
    {id: 4, name: "Qwer", class_name: "Peak"},
    {id: 5, name: "Abdul Rehman", class_name: "Peak"},
]


function UserList() {
    const [searchParm, setSearchParam] = useSearchParams()

    // const slectedName = searchParm.get('name')
    // const slectedClass = searchParm.get('class_name')
    const searchText = searchParm.get('q') || ''

    const searchUser = alUsers.filter((user) => 
        user.name.toLowerCase().includes(searchText.toLowerCase())
    )

    const handleSearch = (e) => {
        const val = e.target.value
        if (val){
            setSearchParam({q: val})
        } else {
            setSearchParam({})
        }
    }
    

    // const filterUsers = alUsers.filter(
    //     (user) => {
    //         if (slectedName && user.name  !== slectedName) return false
    //         if (slectedClass && user.class_name  !== slectedClass) return false
    //         return true
    //     }
    // )

  return (
    <>
    <div>
        <input type="text" placeholder='Search...' onChange={handleSearch} value={searchText}/>
    </div>
    <div>
        {/* <h6>Filter By Name</h6>
        <button className='bg-red-500' onClick={() => setSearchParam({name : "Abdul"})}>Abdul</button>
        <h6>Filter By Class</h6>
        <button className='bg-red-500' onClick={() => setSearchParam({class_name : "Dev"})}>Dev</button> */}

        <h1>List:</h1>
        {/* <ul>
            {filterUsers.map((user) => (
                <li key={user.id}> {user.name} : {user.class_name}</li>
            )
            )}
        </ul> */}
        <ul>
            {searchUser.length > 0 ?(
            searchUser.map((user) => (
                <li key={user.id}> {user.name} : {user.class_name}</li>

            ))) : (
                <p>user not found</p>
            )
            }
        </ul>
    </div>
    </>
  )
}

export default UserList