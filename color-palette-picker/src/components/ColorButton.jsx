function ColorButton(props) {
  return (
    <button
      className={props.isSelected ? "color-button active" : "color-button"}
      style={{ backgroundColor: props.color }}
      onClick={function () {
        props.onClick(props.color);
      }}
    >
      {props.color}
    </button>
  );
}
export default ColorButton;