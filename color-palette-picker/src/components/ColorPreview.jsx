function ColorPreview(props) {
  return (
    <div className="preview-container">
      <div
        className="preview-box"
        style={{ backgroundColor: props.color }}
      ></div>

      <h2>{props.color}</h2>
    </div>
  );
}

export default ColorPreview;