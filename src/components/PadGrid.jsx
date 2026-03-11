
import React from "react";
import DrumPad from "./DrumPad";

function PadGrid({ sounds, setDisplay }) {
  return (
    <div className="pad-grid">
      {sounds.map((s) => (
        <DrumPad key={s.key} sound={s} setDisplay={setDisplay} />
      ))}
    </div>
  );
}

export default PadGrid;
