import React, { useState } from "react";
import PadGrid from "./components/PadGrid";
import Display from "./components/Display";
import { sounds } from "./sounds";

function App() {
  const [display, setDisplay] = useState("");

  return (
    <div id="drum-machine">
      <Display text={display} />
      <PadGrid sounds={sounds} setDisplay={setDisplay} />
    </div>
  );
}

export default App;
