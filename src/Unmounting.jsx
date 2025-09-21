import { useEffect } from "react";

function Unmounting({counter,data}){
useEffect(()=>{
 return()=>{
    console.log("executing the function on unmounting ")
 }
})
    return(
      <div>
         <h1>counter val {counter}</h1>
              <h1>data val {data}</h1>
      </div>

    )
}
export default Unmounting;