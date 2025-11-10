import React from "react";
import "./style.css";


function Header()
{
  return(
    <header className= "header">
      <img className = "logo"
       src = "/img/bac_logo.png"
       alt = "BAC Logo" />
    </header>
  )
}

export default function App() {
  return (
    <div>
      <Header/>
      <h1>Hello StackBlitz!</h1>
      <p>Start editing to see some magic happen :)</p>
    </div>
  );
}
