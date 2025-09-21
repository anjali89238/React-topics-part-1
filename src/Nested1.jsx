import Nested2 from "./Nested2";

function Nested1({collegedetails}){
 return(
<div style={{border:"1px solid white", padding:"2px 5px ",margin:"10px"}}>
             <h3>College Name : {collegedetails.name}</h3>
            <h3>City : {collegedetails.city}</h3>

            <h3>Website : {collegedetails.website}</h3>
            <h3>Student</h3>
            
             
                <Nested2 student={collegedetails.student}/>
             
                
           </div>
 )
}
export default Nested1;