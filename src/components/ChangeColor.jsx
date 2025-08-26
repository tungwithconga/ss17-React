import { useState } from "react";

function ChangeColor() {
  const [color, setColor] = useState("black");

  const handleChangeColor = () => {
    setColor(prevColor => (prevColor === "black" ? "red" : "black"));
  };

  return (
    <div>
      <p style={{ color: color }}>Tiêu đề văn bản</p>
      <button onClick={handleChangeColor}>Thay đổi màu</button>
    </div>
  );
}

export default ChangeColor;
