import Nested1 from "./Nested1";

function Nestedloop(){
  let collegeDetails=[{
    name:"FIET",
    city:"mumbai",
    website:"fiet@gmail.com",
    student :[
       {
        name:"anjali",
        age:22,
        email:"anjali67@gmail.com"
       },
        {
        name:"annu",
        age:22,
        email:"anjali67@gmail.com"
       },
        {
        name:"babli",
        age:22,
        email:"anjali67@gmail.com"
       },
        {
        name:"loveli",
        age:22,
        email:"anjali67@gmail.com"
       }



    ]
  },
  {
    name:"DU",
    city:"delhi",
    website:"du@gmail.com",
    student :[
       {
        name:"anjali",
        age:22,
        email:"anjali67@gmail.com"
       },
        {
        name:"annu",
        age:22,
        email:"anjali67@gmail.com"
       },
        {
        name:"babli",
        age:22,
        email:"anjali67@gmail.com"
       },
        {
        name:"loveli",
        age:22,
        email:"anjali67@gmail.com"
       }



    ]
  },
  {
    name:"GU",
    city:"pune",
    website:"gu@gmail.com",
    student :[
       {
        name:"anjali",
        age:22,
        email:"anjali67@gmail.com"
       },
        {
        name:"annu",
        age:22,
        email:"anjali67@gmail.com"
       },
        {
        name:"babli",
        age:22,
        email:"anjali67@gmail.com"
       },
        {
        name:"loveli",
        age:22,
        email:"anjali67@gmail.com"
       }



    ]
  },
  {
    name:"IU",
    city:"UP",
    website:"iu@gmail.com",
    student :[
       {
        name:"anjali",
        age:22,
        email:"anjali67@gmail.com"
       },
        {
        name:"annu",
        age:22,
        email:"anjali67@gmail.com"
       },
        {
        name:"babli",
        age:22,
        email:"anjali67@gmail.com"
       },
        {
        name:"loveli",
        age:22,
        email:"anjali67@gmail.com"
       }



    ]
  },
]
    return(

      <>
      <div>
       {
         collegeDetails.map((college,index)=>(
           <div key={index}>
            <Nested1 collegedetails={college}/>
            
            </div>

        ))
       }
      </div>
      </>
    )
}
export default Nestedloop;