import { useState } from "react";

function Form(){
const[name,setName]=useState("");
const[pass,setPass]=useState("");
const[submit,setSubmit]=useState(false);

function handleSubmit(event){
setSubmit({name,pass})
}
return(
    <>
    <h2>input feilds Handling</h2>
    <label htmlFor="name">Name : </label>
      <input type="text" id="name" name="name" onChange={(event)=> {setName(event.target.value)}} value={name} />
    <br />

        <label htmlFor="name">Pasword: </label>
       <input type="password" id="pass" name="pass" onChange={(event)=> {setPass(event.target.value)}} value={pass} />
       <br />
 <button onClick={handleSubmit}>submit</button>
 {/* <h2>{name}</h2>
 <h2>{pass}</h2> */}
 {
    submit && (
        <>
        <h2>submitted Data</h2>
        <h3>Name: {submit.name}</h3>
        <h3>password: {submit.pass}</h3>


        </>
    )
 }

    </>
)
}
export default Form;