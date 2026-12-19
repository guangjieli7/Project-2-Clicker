function ClickUpgrade({cost, gold, maxed, onClick}){
 return(
  <>
   <button className="upgrade-button" disabled = {gold < cost || maxed} onClick = {onClick}>{maxed ? "Max upgrade reached" : `Increase click power [${cost} gold]`}</button>
  </>
 )
}

export default ClickUpgrade