import { useState } from "react";

function Form() {
  const [title, setTitle] = useState("");

  const handleChange = (e) => {
    setTitle(e.target.value);
  };

  return (
    <div>
      <input 
        type="text" 
        placeholder="Nhập nội dung" 
        value={title} 
        onChange={handleChange} 
      />
      <h3>{title}</h3>
    </div>
  );
}

export default Form;
