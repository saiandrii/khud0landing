import "./styles/Header.css";
import logo from "../assets/logokhud.png";
import { useContext, useRef } from "react";
import Button from "./Button";
import { KhudoContext } from "../Context";

const Header = () => {
  window.onscroll = function () {
    scrollFunction();
  };
  function scrollFunction() {
    const header = document.getElementsByClassName("header");
    const headerlinks = document.getElementsByClassName("headerlinks");
    const logo = document.getElementsByClassName("logo");

    if (
      document.body.scrollTop > 100 ||
      document.documentElement.scrollTop > 100
    ) {
      headerlinks[0].style.translate = "-49rem";
      headerlinks[0].style.display = "flex";

      headerlinks[0].style.paddingRight = "1rem";
      headerlinks[0].style.fontSize = "0px";
      headerlinks[0].style.translate = "0rem";

      logo[0].style.translate = "-49rem";

      logo[0].style.width = "100px";
      logo[0].style.height = "50px";
    } else {
      headerlinks[0].style.translate = "0rem";

      headerlinks[0].style.paddingRight = "1rem";
      headerlinks[0].style.fontSize = "0px";
      headerlinks[0].style.translate = "49rem";
      headerlinks[0].style.display = "none";

      logo[0].style.translate = "0rem";

      logo[0].style.width = "100px";
      logo[0].style.height = "50px";
    }
  }
  return (
    <div className="headerContainer">
      <div className="header">
        <img
          className="logo "
          src={logo}
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />

        <div className="headerlinks">
          <Button
            classname="buttonContainer"
            buttonText={"games"}
            onPress={() => window.scrollTo({ top: 960, behavior: "smooth" })}
          />
          <Button
            classname="buttonContainer"
            buttonText={"socials"}
            onPress={() => window.scrollTo({ top: 5000, behavior: "smooth" })}
          />
        </div>
      </div>
    </div>
  );
};

export default Header;

//
