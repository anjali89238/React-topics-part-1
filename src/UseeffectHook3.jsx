// import { useEffect } from "react";
import { useEffect, useState } from "react";
function UseeffectHook3(){
     let [counter,setCounter]=useState(0);
     let [data,setData]=useState(0);
    
// useEffect(()=>{
//    console.log("function is executed in mounted state")
// },[])

useEffect(()=>{
    console.log("function is executed in updating state")
},[counter])


    return(
         <div>
    <h2>useEffect hook</h2>
    <button onClick={()=>setCounter(counter+1)}> counter:{counter}</button>
    <button onClick={()=>setData(data+1)}> data: {data}</button>

 </div>
      
    )
}
export default UseeffectHook3;