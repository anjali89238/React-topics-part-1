import { useState } from 'react';
import profile from './assets/profile.png';
function DynamicConditionalCSS(){
    let [bgcolor,setBackgroundcolor]=useState("white");
    let [display,setDisplay]=useState("block");
 let cardCss={
    border:"1px solid black",
        textAlign:"center",
        width:"250px",
        boxShadow:" 1px 1px 1px 1px",
        margin:" 4px",
        backgroundColor:bgcolor,
 }
 const[textcolor,setTextcolor]=useState("blue");

  const handlebgcolor=(color,bgColor)=>{
        setTextcolor(color);

    setBackgroundcolor(bgColor);
   

    
}
function handleDisplay(displ){
 setDisplay(displ);
}
    return(
<>
        <h1>Inline css and Dynamic and Conditional CSS</h1>
  <div style={{display:display, flexWrap:"wrap"}}>
    <div style={cardCss}>
        <img src={profile} style={{width:"200px"}}  alt="" />
       <div style={{color:textcolor}}> <h2>Arun Pratap</h2>
        <h3>Software Developer</h3>
        </div>

    </div>
    <div style={cardCss}>
        <img src={profile} style={{width:"200px"}}  alt="" />
       <div style={{color:textcolor}}> <h2>Arun Pratap</h2>
        <h3>Software Developer</h3>
        </div>

    </div>
     <div style={cardCss}>
        <img src={profile} style={{width:"200px"}}  alt="" />
       <div style={{color:textcolor}}> <h2>Arun Pratap</h2>
        <h3>Software Developer</h3>
        </div>

    </div>
     <div style={cardCss}>
        <img src={profile} style={{width:"200px"}}  alt="" />
       <div style={{color:textcolor}}> <h2>Arun Pratap</h2>
        <h3>Software Developer</h3>
        </div>

    </div>
     <div style={cardCss}>
        <img src={profile} style={{width:"200px"}}  alt="" />
       <div style={{color:textcolor}}> <h2>Arun Pratap</h2>
        <h3>Software Developer</h3>
        </div>

    </div>
     <div style={cardCss}>
        <img src={profile} style={{width:"200px"}}  alt="" />
       <div style={{color:textcolor}}> <h2>Arun Pratap</h2>
        <h3>Software Developer</h3>
        </div>

    </div>
  </div>
  <button onClick={()=>handlebgcolor("white","grey")}>change Theme</button>
  <button onClick={()=>handlebgcolor("blue","white")}>Default Theme</button>
  <button onClick={()=>handleDisplay("flex")}>change display</button>

</>        
    )
}
export default DynamicConditionalCSS;