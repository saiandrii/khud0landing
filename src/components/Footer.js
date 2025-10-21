import "./styles/Footer.css";

import logo from "../assets/logokhud.png";

const Footer = () => {
  return (
    <div>
      <div className="footer">
        <div>
          <img className="logofooter" src={logo} />
        </div>
        <div className="socialslist">
          <div>
            E-Mail: <a>business@kiepska.pl</a>
          </div>
          <div>
            Steam:{" "}
            <a
              href="https://store.steampowered.com/dev/Kiepska"
              target="_blank"
            >
              Kiepska Spółka
            </a>
          </div>

          <div>
            Youtube ENG:{" "}
            <a href="https://www.youtube.com/@Jan-Kiepski" target="_blank">
              Jan Kiepski: About Games
            </a>
          </div>
          <div>
            Youtube PL:{" "}
            <a href="https://www.youtube.com/@Jan-Kiepski-PL" target="_blank">
              {" "}
              Jan Kiepski: O Grach
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
