import React, { useContext, useEffect } from "react";
import "./styles/Button.css";
import "./styles/Main.css";
import { KhudoContext } from "../Context";

const Button = ({
  buttonText,
  onPress,
  classname,
  onmouseover,
  onmouseleave,
}) => {
  return (
    <div
      onClick={onPress}
      className={classname}
      onMouseOver={onmouseover}
      onMouseLeave={onmouseleave}
    >
      <div>{buttonText}</div>
    </div>
  );
};

export default Button;
