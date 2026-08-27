import React from "react";

function App() {
  const handleClick = () => {
    alert("Button Clicked");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>React Selenium Jenkins Demo</h1>

      <button id="btn" onClick={handleClick}>
        Click Me
      </button>
    </div>
  );
}

export default App;