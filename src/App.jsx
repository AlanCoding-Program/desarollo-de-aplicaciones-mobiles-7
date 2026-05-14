import { useState } from 'react'
import Lista from './componentes/Lista'
import './App.css'

function App() {
 /*  const [contador, setContador] = useState(0)

  const handleClick = () => {
    setContador(contador + 1)
  }
  
  const Click = () => {
    if (contador > 0) {
      setContador(contador - 1)
    }
  }

  const Click2 = () => {
    setContador(contador + 5)
  }

  const Click3 = () => {
    if (contador > 0) {
      setContador(contador - 5)

    }
  }

  const [interruptor, setInterruptor] = useState(true)
  
  const Click4 = () => {
    setInterruptor (!interruptor)

  } */




  return (
    <>

    <Lista></Lista>
      {/* <h1>{contador}</h1>
      <button className='counter' onClick={handleClick}>Incrementar</button>
      <button className='counter' onClick={Click}>descontar</button>
      <button className='counter' onClick={Click2}>Incrementar +5</button>
      <button className='counter' onClick={Click3}>descontar -5</button>
      <button className='counter' onClick={Click4}>Interruptor</button>
      <h1>{interruptor ? "prendido" : "apagado"}</h1>
      
       */}
    </>
  )
}

export default App
