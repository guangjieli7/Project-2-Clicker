function Clicker({img, onClick}){
 return(
  <button className="clicker-button" onClick={onClick}>
   <img className="clicker-image" src={img}></img>
  </button>
 );
}

export default Clicker