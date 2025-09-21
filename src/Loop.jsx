function Loop(){
 let obj=[{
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
 
    return(
 <div>
    <h1>loop in jsx using map</h1>
   <table>
    <thead>
        <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
        </tr>
    </thead>
    <tbody>
        { 
            obj.map((user)=>(
                 <tr key={user.id}>
                    
                  <td>{user.name}</td>
                 <td>{user.age}</td>
                  <td>{user.email}</td>
                 
                 </tr>
            ))
        }
    </tbody>
   </table>

 </div>    
 )
}

export default Loop