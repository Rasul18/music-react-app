import { useState } from 'react'
import style from 'index.css'

function App() {
  const [count, setCount] = useState(2)
    const plusOne = () => {
        setCount( count + 1) 
      }
  return (
    <>
      <h1>{count}</h1>
      <button onClick={plusOne}>
        Нажми, чтобы увеличить
      </button>
      <h2>{count}</h2>
    </>
  )
}

export default App
