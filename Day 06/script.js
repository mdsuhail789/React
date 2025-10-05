import React, { useState } from "react";
import ReactDOM from "react-dom/client";

function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }
  function decrement() {
  
    setCount(count - 1);
    
  }

  return (
    <div id="first">
      <div id="count">
        <h1>Count: {count}</h1>
      </div>
      <div id="but">
        <button onClick={increment}>Increment {count}</button>
        <button onClick={decrement}>Decrement {count}</button>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Counter />);
