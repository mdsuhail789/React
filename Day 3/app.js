import React from "react";
import ReactDOM from "react-dom/client";


const div1 = React.createElement("div", {}, [
  React.createElement(
    "h1",
    {
      key: "first",
      id: "first",
      className: "Rahul",
      style: { backgroundColor: "blue", fontSize: "30px", color: "pink" }
    },
    "Hello Coder Army"
  ),
  React.createElement(
    "h2",
    {
      key: "second",
      id: "second",
      className: "Rahul",
      style: { backgroundColor: "black", fontSize: "30px", color: "pink" }
    },
    "Maja aaya muje"
  )
]);


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(div1);
