import { useState } from "react";

function Exercise01() {
  const [fullName] = useState("Nguyễn Văn A");

  return (
    <h2>Họ và tên: {fullName}</h2>
  );
}

export default Exercise01;
