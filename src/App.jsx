import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Title from './Title'
import ProductTab from './ProductTab'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <ProductTab/>
    </>
  )
}

export default App
