function ReuseComponent ({data}){

    return(
            <div style={{color:"cyan", border: "1px solid white", padding:"4px", margin:"4px"}}>
                  
                  <h3>name: {data.name}</h3>
                <h3> age: {data.age}</h3>
                  <h3>email: {data.email}</h3>

            </div>
    )
}
export default ReuseComponent;