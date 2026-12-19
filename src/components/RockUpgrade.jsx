function RockUpgrade({cost, gold, maxed, onClick}){
 return(
  <>
   <button className="upgrade-button" disabled = {gold < cost || maxed} onClick = {onClick}>{maxed ? "Max upgrade reached" : `Upgrade Rock [${cost} gold]`}</button>
  </>
 )
}

export default RockUpgrade