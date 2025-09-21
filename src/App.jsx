import { useState } from "react"
import CounterButton from "./CounterButton"
import Props from "./Props"
import Toggle from "./Toggle"
import Form from "./Form"
import Checkbox from "./Checkbox"
import CssModule from "./CssModule"
import Radio from "./radio"
import Loop from "./Loop"
import ReuseComponent from "./ReuseComponent"
import Nestedloop from "./Nestedloop"
import UseeffectHook1 from "./UseeffectHook1"
import UseeffectHook3 from "./UseeffectHook3"
import Unmounting from "./Unmounting"
import DynamicConditionalCSS from "./DynamicConditionalCSS"
import StyledComponent from "./StyledComponent";
import BootstrapPractice from "./BootstrapPractice"
function App() {
 const [display,setDisplay]=useState(true);
 const [counter,setCounter]=useState(0);
  const [data,setData]=useState(0)

let obj1=[{
    name:"anjali",
    age:22,
    email:"anjali67@gmail.com"
 },
 {
    name:"anju",
    age:20,
    email:"anjali67@gmail.com"
 },
 {
    name:"annu",
    age:21,
    email:"anjali67@gmail.com"
 },
 {
    name:"tanu",
    age:22,
    email:"anjali67@gmail.com"
 },
]
// let [student,setStudent]=useState("");
//  let obj={
//   name: "anjali",
//   age:22,

//  }
//  let arr=['IIT','NIT','IET']

  return (
    <>
    {/* <CounterButton /> */}
   {/* <Toggle /> */}
   {/* <Props name="anjali" age={22} /> */}
    {/* <Props userDetails={obj} /> */}
    {/* <Props arrDetails={arr} /> */}

   {/* {
    student && <Props details={student} />
   } 
<button onClick={()=>setStudent("Anjali chauhan")}> click</button> */}

{/* <Props name="anjali"/> */}
{/* <Props color="blue" >
  <h1> hello dear </h1>
</Props> */}

{/* <Form /> */}
{/* <Checkbox /> */}
{/* <Radio /> */}
{/* <Loop /> */}

{/* reusing component in loop  */}
{/* {
  obj1.map((user)=>(
       <div key={user.id}>
        <ReuseComponent data={user} />
       </div>
  ))
} */}
{/* <Nestedloop/> */}
{/* <UseeffectHook1 /> */}

{/* <UseeffectHook3 /> */}
{/* <Unmounting />
{display? <Unmounting counter={ counter} data={data} />: null}
  <button onClick={()=>setCounter(counter+1)}> counter</button>
    <button onClick={()=>setData(data+1)}> data:</button>
    <button onClick={()=>setDisplay(false)}>toggle</button> */}
{/* <DynamicConditionalCSS /> */}
{/* <CssModule/> */}
{/* <StyledComponent /> */}
<BootstrapPractice />
    </>
  )
}

export default App
