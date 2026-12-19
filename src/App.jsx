import { useState } from 'react'
import './App.css'
import Clicker from './components/Clicker.jsx'
import GoldCounter from './components/GoldCounter.jsx'
import rock from './assets/rock.png'

function App() {
 const [gold, setGold] = useState(0)

 const rockValue = 1
 const clickPower = 1

 const handleClick = () => setGold(currentGold => currentGold + rockValue * clickPower)

 return (
  <>
   <GoldCounter gold={gold}></GoldCounter>
   <Clicker img={rock} onClick={handleClick}></Clicker>
  </>
 )
}

export default App
