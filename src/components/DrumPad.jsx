import React from "react";

function DrumPad({ sound, setDisplay }) {
  const playSound = () => {
    const audio = document.getElementById(sound.key);
    audio.currentTime = 0;
    audio.play();
    setDisplay(sound.id);
  };

  const handleKeyPress = (e) => {
    if (e.key.toUpperCase() === sound.key) playSound();
  };

  React.useEffect(() => {
    document.addEventListener("keydown", handleKeyPress);
    return () => document.removeEventListener("keydown", handleKeyPress);
  });

  return (
    <div id={sound.id} className="drum-pad" onClick={playSound}>
      {sound.key}
      <audio className="clip" id={sound.key} src={sound.url}></audio>
    </div>
  );
}

export default DrumPad;
