import { useEffect, useState } from "react";
import UseeffectHook2 from "./UseeffectHook2";
function UseeffectHook1(){
    let [counter,setCounter]=useState(0);
    let [data,setData]=useState(0);


//  handle state side effect    
//  useEffect(()=>{
//     counterfunction()


//  },[counter])
 

//  useEffect(()=>{
//     datafunc();


//  },[])

   //  function counterfunction(){
   //      console.log("this is counter " ,{counter})
   //  }
   
   //  function datafunc(){
   //      console.log("this is data",{data})
   //  }


    return(
    <div>
    <h2>useEffect hook</h2>
    <UseeffectHook2 counter={counter} data={data}/>
    <button onClick={()=>setCounter(counter+1)}> counter:</button>
    <button onClick={()=>setData(data+1)}> data:</button>

 </div>
    )
}
export default UseeffectHook1;