import { useEffect } from "react";
// HANDLE props side effect 
function UseeffectHook2({counter,data}){

     useEffect(()=>{
    counterfunction()


 },[counter])
 

 useEffect(()=>{
    datafunc();


 },[])

    function counterfunction(){
        console.log("this is counter " ,{counter})
    }
    function datafunc(){
        console.log("this is data",{data})
    }
    return(

<div>
    <h1> counter : {counter}</h1>
    <h1>data :{data}</h1>
</div>
    )
}
export default UseeffectHook2