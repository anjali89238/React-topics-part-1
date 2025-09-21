import { useState } from "react";
function CounterButton(){
    const [counter,setCounter]=useState(0)
   return(
    <>
    <h1>Counter value = {counter}</h1>
    <button  onClick={()=>setCounter(counter+1)}>Increase</button>
    <button  onClick={()=>setCounter(counter-1)}>Decrease</button>
    {
        counter==0?<h3>condition 1</h3>:
        counter==1?<h3>condition 2</h3>:
        counter==2?<h3>condition 3</h3>:
        counter==3?<h3>condition 4</h3>:
        <h3> other condition</h3>
    }

    </>
   )
}
export default CounterButton