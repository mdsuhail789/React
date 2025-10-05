const element = React.createElement("h1", {}, "Hello Sarvesh");

// Correct ReactDOM (not ReactDom)
const ReactRoot = ReactDOM.createRoot(document.getElementById("d"));

ReactRoot.render(element);
