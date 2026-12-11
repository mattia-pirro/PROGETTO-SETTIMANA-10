import { useParams } from "react-router";
import { IoIosSearch } from "react-icons/io";

const MyMeteo = () => {
  const { cityId } = useParams();

  let content;
  if (cityId) {
    content = <p>Id città: {cityId}</p>;
  } else {
    content = (
      <div className="d-flex flex-column justify-content-center align-items-center text-center px-3">
        <IoIosSearch
          style={{ width: "160px", height: "160px", color: "#1e2a4a" }}
        />
        <h2 className="fw-bold" style={{ color: "#1e2a4a" }}>
          Inizia a cercare la tua città
        </h2>
        <p className="fs-5 m-0 mt-1" style={{ color: "#1e2a4a" }}>
          Scrivi il nome di una città nella barra di ricerca per scoprire il
          meteo.
        </p>
      </div>
    );
  }

  return (
    <main
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      {content}
    </main>
  );
};

export default MyMeteo;
