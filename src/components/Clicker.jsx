function Clicker({img, onClick}){
 return(
  <button className="clicker-button" onClick={onClick}>
   <img src={img}></img>
  </button>
 );
}

export default Clicker;