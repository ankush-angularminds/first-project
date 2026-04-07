import React from "react";

export default function Language({
  name,
  backgroundColor,
  color,
  eliminated,
} = props) {
  return (
    <>
      <li
        className={eliminated ? "eliminated" : null}
        style={{ backgroundColor: backgroundColor, color: color }}
      >
        {name}
        <span className="sr-only">{`You lost ${name}`}</span>
      </li>
    </>
  );
}
