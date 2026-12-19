function GoldCounter({gold}){
 const formattedGold = gold.toLocaleString()
 return(
  <>
   <header className="gold-counter">
    <h1> Gold: {formattedGold} </h1>
   </header>
  </>
 )
}

export default GoldCounter