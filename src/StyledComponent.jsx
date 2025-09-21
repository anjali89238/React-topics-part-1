import { Component } from "react";
import styled from "styled-components";
function StyledComponent(){

    // first way to use styled Component using backticks 
    const Heading = styled.h1`
    color:red;
    background-color:pink;
    font-Style:italic;
`
// second way o use styles component is using object
const StyleButton= styled.button({
    color:"red",
    backgroundColor:"yellow",
    width:"100px",
    border:"1px solid black",
})

    return(
       <div>
         <h1> css styling using Styles component </h1>
      <Heading>hello dear ! </Heading>
      <Heading>hope you're doing well</Heading>
      <StyleButton>click me</StyleButton>
            <StyleButton>delete me</StyleButton>

      <StyleButton>add me</StyleButton>

       </div>
    )
}
export default StyledComponent;