import { useState } from "react";
import CounterButton from "./CounterButton";

function Toggle(){
   const[display,setDisplay]=useState(false);
   function handleDisplay(){
    setDisplay(!display)
   }
//    const name="Anjali Chauhan"
   return(
  <div>
    <h2>hide and show using conditional rendering</h2>

    
    {/* Hiding and showing name using conditional rendering  */}
    {/* { display? <h1>{name}</h1> : null} */}


    {/* hiding and showing the component using conditional rendering  */}
    {display? <CounterButton /> : null}

    <button onClick={handleDisplay}>Toggle</button>


  </div>
   )
}
export default Toggle;