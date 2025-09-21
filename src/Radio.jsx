import { useState } from "react";
function Radio(){
const [radio,setRadio]=useState("female")
const [dropdown,setDropdown]=useState("");
return(
<>

<h2>Radio button</h2>
<input type="radio" onChange={(event)=>setRadio(event.target.value)} id="male" name="male" value={"male"} checked={radio=="male"} />
<label htmlFor="male">MALE</label>
<input type="radio" onChange={(event)=>setRadio(event.target.value)} id="female" name="female" value={"female"}  checked={radio=="female"}/>
<label htmlFor="female">FEMALE</label>
 
<h3>selected gender {radio} </h3>

<select name="city" id="city" onChange={(event)=>setDropdown(event.target.value)} defaultValue={"delhi"}>

    <option value="Noida"> Noida</option>
    <option value="delhi"> delhi</option>
    <option value="gurgaon"> gurgoan</option>
    <option value="mumbai"> mumbai</option>

</select>
<h2>selected city {dropdown}</h2>

</>
)

}
export default Radio;