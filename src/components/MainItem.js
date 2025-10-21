import React, { useState } from "react";
import Button from "./Button";

const MainItem = ({ item, index }) => {
  const [click, setClick] = useState(false);

  function checkVisibility() {
    const revealItems = document.querySelectorAll(".cardContainer");
    revealItems.forEach((item) => {
      const itemTop = item.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (itemTop < windowHeight) {
        item.classList.add("is-visible");
      }
    });
  }

  window.addEventListener("scroll", checkVisibility);

  return (
    <div className="cardContainer">
      <div class="container">
        <div class="card">
          <div class="slide slide1">
            <div class="content">
              <div class="icon">
                {!click ? (
                  <img
                    onClick={() => {
                      window.open(item?.socials?.steam, "_blank");
                    }}
                    className="mainimage"
                    src={item?.image}
                    onMouseOver={() => setClick(true)}
                  />
                ) : (
                  <video
                    onClick={() => {
                      window.open(item?.socials?.steam, "_blank");
                    }}
                    className="video"
                    autoPlay={true}
                    muted={true}
                    src={item?.video}
                    onMouseLeave={() => {
                      setClick(false);
                    }}
                  />
                )}
              </div>
            </div>
          </div>

          <div class="slide slide2">
            <div class="content">
              <div className="mainlinks">
                <div
                  style={{
                    fontSize: "30px",
                    fontWeight: "bold",
                    paddingBottom: "1rem",
                  }}
                >
                  {item?.name}
                </div>
                <div className="maindesc">{item?.desc}</div>
                <div class="mainsocials">
                  {item?.socials?.steam && (
                    <a href={item?.socials?.steam} target="_blank">
                      steam{" "}
                    </a>
                  )}
                  {item?.socials?.devlog && (
                    <a href={item?.socials?.devlog} target="_blank">
                      devlog
                    </a>
                  )}
                  {item?.socials?.presskit && (
                    <a href={item?.socials?.presskit} target="_blank">
                      presskit
                    </a>
                  )}
                  {item?.socials?.console && (
                    <a href={item?.socials?.console} target="_blank">
                      consoles
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* // <div key={index} className="mainitem">
    //   {!click ? (
    //     <img
    //       onClick={() => {
    //         window.open(item?.socials?.steam, "_blank");
    //       }}
    //       className="mainimage"
    //       src={item?.image}
    //       onMouseOver={() => setClick(true)}
    //     />
    //   ) : (
    //     <video
    //       onClick={() => {
    //         window.open(item?.socials?.steam, "_blank");
    //       }}
    //       className="video"
    //       autoPlay={true}
    //       muted={true}
    //       src={item?.video}
    //       onMouseLeave={() => {
    //         setClick(false);
    //       }}
    //     />
    //   )}

    //   <div className="mainlinks">
    //     <div
    //       style={{
    //         fontSize: "30px",
    //         paddingBottom: "1rem",
    //         fontWeight: "bold",
    //       }}
    //     >
    //       {item?.name}
    //     </div>
    //     <div style={{ fontSize: "15px" }}>{item?.desc}</div>
    //     {/* <a href={item?.socials.steam} target="_blank">
    //       steam{" "}
    //     </a>
    //     <a href={item?.socials.devlog} target="_blank">
    //       devlog
    //     </a>
    //     <a href={item?.socials.presskit} target="_blank">
    //       presskit
    //     </a> */}
    </div>
    // </div> */}
  );
};

export default MainItem;
