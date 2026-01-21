import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import ProductTab from './ProductTab'

function App() {
let styles={
display:"Flex",
justifyContent: "center",
  alignItems: "center",

} ;
  return (
    <>
    <h1 style={styles}>BLOCKBLUSTER DEALS | Shop Now </h1>
     <ProductTab/>
    </>
  )
}

export default App
