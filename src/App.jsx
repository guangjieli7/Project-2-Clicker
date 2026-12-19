import { useState } from 'react'
import './App.css'
import Clicker from './components/Clicker.jsx'
import GoldCounter from './components/GoldCounter.jsx'
import RockUpgrade from './components/RockUpgrade.jsx'
import ClickUpgrade from './components/ClickUpgrade.jsx'
import StatsDisplay from './components/StatsDisplay.jsx'
import rocks from './data/values.js'

function App() {
 const [gold, setGold] = useState(0)
 const [rock, setRock] = useState(rocks[0])
 const [rockCost, setRockCost] = useState(10)
 const [power, setPower] = useState(1)
 const [clickCost, setClickCost] = useState(5)
 const [totalClicks, setTotalClicks] = useState(0)
 const [totalGold, setTotalGold] = useState(0)


 const isRockMaxed = rock.id >= rocks.length
 const isClickMaxed = power >= 10

 const handleClick = () => {
  setGold(currentGold => currentGold + rock.value * power)
  setTotalClicks(totalClicks => totalClicks + 1)
  setTotalGold(totalGold => totalGold + rock.value * power)
 }
 const handleRockUpgrade = () => {
    if (gold >= rockCost && !isRockMaxed) {
      setGold(currentGold => currentGold - rockCost)
      setRock(rocks[rock.id])
      setRockCost(currentCost => currentCost * 5 + 50)
    }
  }
  const handleClickUpgrade = () => {
    if (gold >= clickCost && !isClickMaxed) {
      setGold(currentGold => currentGold - clickCost)
      setPower(currentPower => currentPower + 1)
      setClickCost(currentCost => currentCost * 2)
    }
  }

 return (
  <>
   <GoldCounter gold={gold}></GoldCounter>
   <Clicker img={rock.img} onClick={handleClick}></Clicker>
   <RockUpgrade cost={rockCost} gold={gold} maxed={isRockMaxed} onClick={handleRockUpgrade}></RockUpgrade>
   <ClickUpgrade cost={clickCost} gold={gold} maxed={isClickMaxed} onClick={handleClickUpgrade}></ClickUpgrade>
   <StatsDisplay totalClicks={totalClicks} totalGold = {totalGold} goldPerClick={rock.value * power}></StatsDisplay>
  </>
 )
}

export default App
