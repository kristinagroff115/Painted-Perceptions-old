import footer from "../assets/footer.webp";
import { Link } from "react-router-dom";

const Slide10 = ({ className = "" }) => {
  return (
    <footer className={`slide10 ${className}`}>
      <div
        className="slide1-bg"
        style={{ backgroundImage: `url(${footer})` }}
      ></div>
      <div className="slide10-content">
        <nav className="slide10-nav" aria-label="Footer navigation">
          <a href="#">About Me</a>
          <a href="#">On Perception</a>
          <a href="#">Painting</a>
          <a href="/prose">Prose</a>
          <a href="#">Piano</a>
          <Link to="/workshop">Workshop</Link>
          <Link to="#">Book</Link>
          <a href="#">Contact</a>
        </nav>
      </div>
      <div className="slide10-footer">
        <p>
          Painted Perceptions 2026. All rights reserved. Designed &amp; Developed by
          <a target="-blank" href="https://koderspedia.com/">Koderspedia</a>.
        </p>
        <div className="slide10-socials">
          <a href="#"><i className="fa-brands fa-facebook"></i></a>
          <a href="#"><i className="fa-brands fa-instagram"></i></a>
          <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
          <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
        </div>
      </div>
    </footer>
  );
};

export default Slide10;
