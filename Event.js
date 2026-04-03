import React, { useEffect } from "react";

function Event() {
  useEffect(() => {
    // 1. Select the button and paragraph by their IDs
    const button = document.getElementById("myButton");
    const paragraph = document.getElementById("myParagraph");

    // 2. Define the click event handler
    const handleClick = () => {
      paragraph.innerText = "You clicked the button!";
    };

    // 3. Attach the event listener
    button.addEventListener("click", handleClick);

    // 4. Cleanup on unmount to avoid duplicate listeners
    return () => {
      button.removeEventListener("click", handleClick);
    };
  }, []); // empty dependency array → runs once

  return (
    <div style={{ padding: "20px" }}>
        <h1>Part 3: Event Handling</h1>
      <button id="myButton">Click Me</button>
      <p id="myParagraph"></p>
    </div>
  );
}

export default Event;