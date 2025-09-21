import { useState } from "react";

function Checkbox(){
  const [checkbox,setCheckbox]=useState([]);
 
  function handleCheckbox(event){
    console.log(event.target.value, event.target.checked)
    if(event.target.checked){
        setCheckbox([...checkbox,event.target.value])

// event.target.value: The value of the checkbox that was just selected.
// ...checkbox: Spread the existing values (already selected ones).
// [...checkbox, event.target.value]: Add the new checkbox value to the list.
// So you're adding the new value to the array of selected values.

    }
    else{
        setCheckbox([...checkbox.filter((item) =>item!= event.target.value)])
        
// You're removing the unchecked value from the array.
// checkbox.filter(...): Filters the array to exclude the unchecked value.
// item != event.target.value: Keeps all other values except the one the user just unchecked.
    }
  }

    return(
        <>
        <h1>handle checkbox</h1>
        <div>
            <input type="checkbox" onChange={handleCheckbox} id="js" name="js" value="js" />
            <label htmlFor="js">JS</label>
              <input type="checkbox" onChange={handleCheckbox} id="python" name="python" value="python" />
            <label htmlFor="python">python</label>
              <input type="checkbox" onChange={handleCheckbox} id="java" name="java" value="java" />
            <label htmlFor="java">java</label>
              <input type="checkbox" onChange={handleCheckbox} id="php" name="php" value="php" />
            <label htmlFor="php">php</label>
            
            <h2>{checkbox}</h2>
        </div>
        </>
    )
}
export default Checkbox;