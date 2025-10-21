import { useContext, useRef } from "react";
import "./styles/Hello.css";
import "./styles/Main.css";
import Button from "./Button";
import { KhudoContext } from "../Context";

import { games } from "../assets/games";
import { contractgames } from "../assets/contractgames";

const Hello = () => {
  const { projects, setProjects } = useContext(KhudoContext);
  const revealItems = document.querySelectorAll(".helloBackground");

  // function checkVisibility() {
  //   const revealItems = document.querySelectorAll(".cardContainer");
  //   console.log(revealItems);
  //   revealItems.forEach((item) => {
  //     item.classList.add("is-visible");
  //     console.log("done");
  //   });
  // }

  return (
    <div className="helloContainer">
      <div className="helloBackground" />
      <div className="hellowrapper">
        <div className="hello">Hello</div>

        <div className="helloName">
          my name is <span className="helloKhud0">Khud0</span>
        </div>

        <div className="helloAdditionalText">i'm an indie game developer</div>
        <div className="helloAdditionalText">check out my projects</div>
        <div className="hellobuttonwrapper">
          <Button
            onmouseover={() => setProjects(false)}
            onmouseleave={() => setProjects(false)}
            classname=" helloButtons leftButton"
            buttonText={"personal projects"}
            onPress={() => (
              setProjects(false),
              window.scrollTo({ top: 960, behavior: "smooth" })
            )}
          />
          <Button
            onmouseover={() => setProjects(true)}
            onmouseleave={() =>
              projects ? setProjects(true) : setProjects(false)
            }
            classname=" helloButtons rightButton"
            buttonText={"contract work"}
            onPress={() => (
              setProjects(true),
              window.scrollTo({ top: 960, behavior: "smooth" })
            )}
          />
        </div>
      </div>
      <div className="helloimagecontainer">
        {!projects ? (
          <div className=" helloimagewrapper">
            {games
              .filter((item, index) => index < 6)
              .map((item) => {
                return (
                  <img
                    onClick={() => {
                      window.open(item?.socials?.steam, "_blank");
                    }}
                    onMouseOver={() => {
                      revealItems[0].style.backgroundImage =
                        "url(" + item.image + ")";

                      revealItems[0].style.filter = "blur(5px)";
                    }}
                    onMouseLeave={() => {
                      revealItems[0].style.backgroundImage = "";
                      revealItems[0].style.filter = "";
                    }}
                    className="helloimage"
                    src={item.image}
                  ></img>
                );
              })}
          </div>
        ) : (
          <div className=" helloimagewrapper">
            {contractgames
              .filter((item, index) => index < 5)
              .map((item) => {
                return (
                  <img
                    onClick={() => {
                      window.open(item?.socials?.steam, "_blank");
                    }}
                    onMouseOver={() => {
                      revealItems[0].style.backgroundImage =
                        "url(" + item.image + ")";

                      revealItems[0].style.filter = "blur(5px)";
                    }}
                    onMouseLeave={() => {
                      revealItems[0].style.backgroundImage = "";
                      revealItems[0].style.filter = "";
                    }}
                    className="helloimage"
                    src={item.image}
                  />
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Hello;
