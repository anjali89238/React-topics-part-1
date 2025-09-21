import { Button } from "react-bootstrap"
import { Alert } from "react-bootstrap"
function BootstrapPractice(){
 return(
  <div>
      <h1>hello</h1>
<Button variant="success"  onClick={()=>alert("success")}> ok</Button>
<Button variant="danger"> ok</Button>

<Alert>hello, bootstrap is installed</Alert>
  </div>
 )
}
export default BootstrapPractice