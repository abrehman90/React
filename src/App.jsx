import React from 'react'
import './App.css'
import Navbar from './components/navbar'
import Cards from './components/cards'

function App() {
  return (
    <>
    <Navbar />
    {/* <Cards image={'https://v1.tailwindcss.com/img/card-top.jpg'} name={"card1"} role={"Dev"} description={"this is a card "} />
    <Cards image={'https://v1.tailwindcss.com/img/card-top.jpg'} name={"card2"} description={"this is a card 2"} /> */}
    {/* <Cards image={'https://v1.tailwindcss.com/img/card-top.jpg'} data={{name:"card3", description: "this is a card 3"}} /> */}
    <Cards />
    </>
  )
}

export default App