//  function Props(Props){

//     return(
//         <>
//         <h1>Props in react</h1>
//         <h2>Name : {Props.name}</h2>
//         <h2>Age :{Props.age}</h2>
//         </>
//     )
// }
// export default Props;


// in 2 way we are passing object so that is easy to access 

// function Props({name,age}){

//     return(
//         <>
//         <h1>Props in react</h1>
//         <h2>Name : {Props.name}</h2>
//         <h2>Age :{Props.age}</h2>
       

//         </>
//     )
// }
// export default Props;


//  we are passing object

// function Props({userDetails}){

//     return(
//         <>
//         <h1>Props in react</h1>
//         <h2>Name : {userDetails.name}</h2>
//         <h2>Age :{userDetails.age}</h2>
       

//         </>
//     )
// }
// export default Props;

// we are passing an array here

// function Props({arrDetails}){

//     return(
//         <>
//         <h1>Props in react</h1>
//        <h3>{arrDetails}</h3>
//        <h3>{arrDetails[0]}</h3>
//        <h3>{arrDetails[1]}</h3>
//        <h3>{arrDetails[2]}</h3>

//         </>
//     )
// }
// export default Props;
 

// passing through click event 
// function Props({details}){

//     return(
//         <>
//         <h1>Props in react</h1>
//         <h2>{details}</h2>
      
//         </>
//     )
// }
// export default Props;

// default properties

// function Props({name="new user"}){

//     return(
//         <>
//         <h1>Props in react</h1>
//         <h2>{name}</h2>
      
//         </>
//     )
// }
// export default Props;


// passing html as props 

function Props({children,color}){

    return(
        <>
        <h1>Props in react</h1>
        <div style={{color:color, border: "1px solid pink"}}>
             {children}
        </div>
      
        </>
    )
}
export default Props;