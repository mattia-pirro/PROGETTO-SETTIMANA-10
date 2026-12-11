import { useNavigate } from "react-router";
import notFound from "../assets/img/notfound.png";

const MyNotFound = () => {
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };

  return (
    <main
      className="d-flex flex-column justify-content-center align-items-center bg-white"
      style={{ height: "100vh" }}
    >
      <img
        src={notFound}
        alt="Città non trovata"
        className="w-75 h-75"
        style={{ objectFit: "contain" }}
      />
      <button
        type="button"
        className="meteoBtn btn rounded-pill px-4 py-2 fw-bold border-0 mt-3"
        style={{ backgroundColor: "#76D3CE", color: "#12263a" }}
        onClick={goBack}
      >
        <span
          className="d-inline-block me-1"
          style={{ transform: "scaleX(-1)" }}
        >
          ➜
        </span>
        Torna indietro
      </button>
    </main>
  );
};

export default MyNotFound;
