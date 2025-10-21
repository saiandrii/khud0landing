import MainItem from "./MainItem";
import { games } from "../assets/games";
import { contractgames } from "../assets/contractgames";
import "./styles/Main.css";
import "./styles/styles.css";
import "./styles/ContractTheme.css";
import Hello from "./Hello";
import { useContext, useEffect, useRef } from "react";
import { KhudoContext } from "../Context";

const Main = () => {
  const { projects, setProjects } = useContext(KhudoContext);
  const { mainCoord, setMainCoord } = useContext(KhudoContext);
  const coordRef = useRef(null);
  useEffect(() => {
    if (coordRef.current) {
      const rect = coordRef.current.getBoundingClientRect();

      setMainCoord(rect);
    }
  }, [projects]);
  return (
    <div className="mainContainer">
      <Hello />
      <div className="mainitemwrapper">
        <div ref={coordRef} className="main">
          {!projects
            ? games.map((item, key) => <MainItem item={item} index={key} />)
            : contractgames.map((item, key) => (
                <MainItem item={item} index={key} />
              ))}
        </div>
        {/* <div className="gamesTitle">Check out my games</div> */}
      </div>
    </div>
  );
};

export default Main;
