function Clicker({img, onClick}){
 return(
  <button class="clicker-button" onClick={onClick}>
   <img src={img} alt="rock"></img>
  </button>
 );
}

export default Clicker;