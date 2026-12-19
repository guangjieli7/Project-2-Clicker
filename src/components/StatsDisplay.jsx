import {useState} from 'react'

function StatsDisplay({totalClicks, totalGold, goldPerClick}){
 const [selectedStat, setSelectedStat] = useState('clicks')
 const stats = {
  gold: {
   label: 'Total Gold Earned',
   value: totalGold.toLocaleString(),
  },
  clicks: {
   label: 'Total Clicks',
   value: totalClicks.toLocaleString(),
  },
  currentGoldPerClick: {
   label: 'Current Gold Per Click',
   value: goldPerClick.toLocaleString(),
  },
 }

 return (
  <>
   <form className="stat-form" onSubmit={event => event.preventDefault()}>
    <select id="display" value={selectedStat} onChange={event => setSelectedStat(event.target.value)}>
     <option value="gold">Total Gold Earned</option>
     <option value="clicks">Total Clicks</option>
     <option value="currentGoldPerClick">Current Gold Per Click</option>
    </select>
    <p> {stats[selectedStat].value}</p>
    </form>
   </>
 )
}

export default StatsDisplay