import { Link } from "react-router";
import home from "../assets/img/home.jpg";

const MyHome = () => {
  return (
    <main
      className="d-flex flex-column justify-content-center align-items-center text-center px-3"
      style={{
        height: "100vh",
        backgroundImage: `url(${home})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <h1 className="text-white fw-bold display-4 mb-3">
        Benvenuti in EpiWeather
      </h1>
      <p className="text-white fs-5 mb-4">
        Scopri tutto sul meteo della tua città e salva le tue città preferite.
      </p>
      <Link
        to="/meteo"
        className="meteoBtn btn rounded-pill px-4 py-2 fw-bold border-0"
        style={{ backgroundColor: "#76D3CE", color: "#12263a" }}
      >
        Inizia ora a cercare la tua città ➜
      </Link>
    </main>
  );
};

export default MyHome;
