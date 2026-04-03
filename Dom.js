import React from "react";

function dom() {
  // Function to change the heading text
  const changeHeading = () => {
    // Select the heading by ID and update its text
    document.getElementById("myHeading").innerText =
      "JavaScript is controlling this page!";
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* Heading */}
      <h1>Part 2: DOM Manipulation</h1>
      <h2 id="myHeading">Welcome to my website</h2>

      {/* Button */}
      <button onClick={changeHeading}>Click Me</button>
    </div>
  );
}

export default dom;