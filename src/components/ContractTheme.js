import { useContext, useEffect } from "react";
import { KhudoContext } from "../Context";
import "./styles/Main.css";
import "./styles/styles.css";
import "./styles/ContractTheme.css";

const ContractTheme = () => {
  const { projects, setProjects } = useContext(KhudoContext);

  useEffect(() => {
    const revealItems = document.querySelectorAll(".mainContainer");
    const buttonTheme = document.querySelectorAll(".buttonContainer");
    const liquid = document.querySelectorAll(".liquid");
    const khudo = document.querySelectorAll(".helloKhud0");
    const buttonhover = document.querySelectorAll(".helloButtons");
    const filteredBorder = [...document.querySelectorAll("*")].filter(
      (el) =>
        getComputedStyle(el).borderColor === "rgb(189, 23, 46)" ||
        "rgb(23, 81, 189)"
    );

    if (projects) {
      liquid.forEach((e) => e.classList.add("liquidbackground"));
      buttonTheme.forEach((e) => e.classList.add("contractbackground"));
      buttonhover.forEach((e) => e.classList.add("contractbackgroundhover"));

      filteredBorder.forEach((e) => (e.style.borderColor = "#1751bd"));
      revealItems[0].classList.add("mainbackground");
      khudo[0].classList.add("contractcolor");
    } else {
      liquid.forEach((e) => e.classList.remove("liquidbackground"));
      buttonhover.forEach((e) => e.classList.remove("contractbackgroundhover"));

      buttonTheme.forEach((e) => e.classList.remove("contractbackground"));

      revealItems[0].classList.remove("mainbackground");
      khudo[0].classList.remove("contractcolor");

      filteredBorder.forEach((e) => (e.style.borderColor = "rgb(189, 23, 46)"));
    }
  }, [projects]);
};
export default ContractTheme;
