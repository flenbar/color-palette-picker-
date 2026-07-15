import { useState } from "react";
import ColorButton from "./components/ColorButton";
import ColorPreview from "./components/ColorPreview";
import Card from "./components/Card";

function App() {
  const colors = ["Red", "Blue", "Green", "Yellow", "Purple"];
  const [selectedColor, setSelectedColor] = useState("");
  function handleColorClick(color) {
    setSelectedColor(color);
  }
  function handleReset() {
    setSelectedColor("");
  }
  return (
    <Card>
      <h1>Color Palette Picker</h1>

      <div className="button-container">
        {colors.map(function (color) {
          return (
            <ColorButton
              key={color}
              color={color}
              onClick={handleColorClick}
              isSelected={selectedColor === color}
            />
          );
        })}
      </div>

      {selectedColor ? (
        <ColorPreview color={selectedColor} />
      ) : (
        <p className="message">No color selected yet</p>
      )}
      <button className="reset-button" onClick={handleReset}>
        Reset
      </button>
    </Card>
  );
}
export default App;
