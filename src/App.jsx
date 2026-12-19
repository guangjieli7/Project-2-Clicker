import { useState } from 'react'
import './App.css'
import Clicker from './components/Clicker.jsx'
import rock from './assets/rock.png'

function App() {
 const [count, setCount] = useState(0)
 return (
  <>
   <p>Count: {count}</p>
   <Clicker img={rock} onClick={() => setCount(prevCount => prevCount + 1)}> </Clicker>
  </>
 )
}

export default App
