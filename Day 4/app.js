import React from "react";
import ReactDOM from "react-dom/client";
 
const element1 = <h1>Hello Coder Army</h1>

// function
//jsx me js ke expression likh sakte ho ,array  
// par js ke statemnt nhi likh sakte hai
// expression wo hote hai jo output lake de
let obj ={
    name:"Rohit",
    age: 23
}
const arr =["Rohit", 23, 24]

function greet(name){
    return <h2>hello bhaiya {name}</h2>
}

// second way function  caal(jsx format - first letter capital)
function Greet(props){
    return <h2>hello bhaiya {props.name} {props.age}</h2>
}
const element3 = <Greet name ="Rohit" age ="23"/>;

const Root = ReactDOM.createRoot(document.getElementById("root"));

//Root.render(greet("Rohit"));
Root.render(element3);

