function Nested2({student}){

    return(
        <>
      {
          student.map((student)=>(
            <ul>
                <li>name : {student.name}</li>
           <li>age : {student.age}</li>
            <li>email : {student.email}</li>
            </ul>
        ))
      }
        </>
       

    )
}
export default Nested2;