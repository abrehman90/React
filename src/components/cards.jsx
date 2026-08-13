import {React, useState, useEffect} from 'react';

// export default function Card({image, data}) {
export default function Card({image, data}) {
  // UseState
  // let [a,b] = useState(1);
  // const handleIncrement = () => {
  //   b(a + 1)
  // }
  //   const handleDecrement = () => {
  //   b(a - 1)
  // }

  // UseEffect
  // useEffect(() => {
  //   // alert("first alert")
  //   document.title = "First"
  // }, [])

  // Real Time Api Calling
  const [users, setUser] = useState([]);
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
    .then((response) => response.json())
    .then((data) => {
      setUser(data);
      setLoading(false);
    })
  }, [])

  if (loading) return <h1>Data Loading.....</h1>;

  return (
    // <div className="max-w-sm mx-auto overflow-hidden bg-white border border-gray-200 rounded-2xl shadow-sm transition-all duration-300 hover:shadow-md dark:bg-gray-800 dark:border-gray-700">
    //   {/* Card Image */}
    //   {image && (
    //     <img 
    //       className="object-cover w-full h-48" 
    //       src={image} 
    //       alt={data.name || "Card image"} 
    //     />
    //   )}

    //   {/* Card Content Body */}
    //   <div className="p-5">
    //     {data.role && (
    //       <span className="text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
    //         {data.role}
    //       </span>
    //     )}
        
    //     <h5 className="mt-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white">
    //       {data.name}
    //     </h5>
        
    //     <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
    //       {data.description}
    //     </p>

    //     {/* Action Button */}
    //     <button className="inline-flex items-center justify-center w-full px-4 py-2.5 mt-4 text-sm font-medium text-white bg-blue-600 rounded-xl hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 transition-colors dark:bg-blue-500 dark:hover:bg-blue-600">
    //       View Profile
    //     </button>
    //   </div>
    // </div>
    <>
    {/* UseState */}
    {/* <div className='text-red bg-yellow-500'>
      <h1>{a}</h1>
      <button onClick={handleIncrement} className='bg-green-950 text-white'>Inc</button>
      <div className='flex gap-4 mt-4'>
      <button onClick={handleDecrement} className='bg-green-950 text-white'>Dec</button>
      </div>
    </div> */}
    {/* UseEffect */}
    <ul>
      {users.slice(0, 8).map((user) => (
        <li>{user.name}, {user.email}, {user.address.city}, {user.address.geo.lat}</li>
      ))}
    </ul>
    </>
  );
}
