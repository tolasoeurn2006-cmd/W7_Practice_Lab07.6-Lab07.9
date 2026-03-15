import React, { useState } from "react";

function App() {

  // Boolean state
  const [isRaining, setIsRaining] = useState(false);

  function onSunClick() {
    // when clicking Sunny Time
    setIsRaining(false);
  }

  function onRainClick() {
    // when clicking Rain Time
    setIsRaining(true);
  }

  function getTitle() {
    // change title depending on weather
    return isRaining ? "Rain Time" : "Sun Time";
  }

  function getBackgroundColor() {
    // change background class
    return isRaining ? "rainy" : "sunny";
  }

  return (
    <main className={getBackgroundColor()}>
      <h1>{getTitle()}</h1>

      <button onClick={onSunClick}>Sunny Time</button>
      <button onClick={onRainClick}>Rain Time</button>
    </main>
  );
}

export default App;