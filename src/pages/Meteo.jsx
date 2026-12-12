import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { Container, Row, Col } from "react-bootstrap";
import { IoIosSearch } from "react-icons/io";
import { weatherUrl } from "../config";
import MySidebar from "../components/Sidebar";
import MyMeteoPage from "../components/MeteoPage";
import MySpinner from "../components/Spinner";
import ErrorAlert from "../components/Alert";

const MyMeteo = () => {
  const { cityId } = useParams();
  const [meteo, setMeteo] = useState(null);
  const [previsioni, setPrevisioni] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || [],
  );

  useEffect(() => {
    if (!cityId) {
      setMeteo(null);
      setPrevisioni(null);
      setError(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchMeteo = async () => {
      setLoading(true);
      setError(null);
      try {
        const responseMeteo = await fetch(
          weatherUrl("weather", { id: cityId }),
          { signal: controller.signal },
        );
        if (!responseMeteo.ok) {
          throw new Error(`HTTP ${responseMeteo.status}`);
        }
        const dataMeteo = await responseMeteo.json();

        const responsePrevisioni = await fetch(
          weatherUrl("forecast", { id: cityId }),
          { signal: controller.signal },
        );
        if (!responsePrevisioni.ok) {
          throw new Error(`HTTP ${responsePrevisioni.status}`);
        }
        const dataPrevisioni = await responsePrevisioni.json();

        setMeteo(dataMeteo);
        setPrevisioni(dataPrevisioni);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchMeteo();

    const abortController = () => {
      controller.abort();
    };

    return abortController;
  }, [cityId]);

  const saveFavorites = (newFavorites) => {
    setFavorites(newFavorites);
    localStorage.setItem("favorites", JSON.stringify(newFavorites));
  };

  const isFavorite = (id) => {
    return favorites.filter((city) => city.id === id).length > 0;
  };

  const removeFavorite = (id) => {
    saveFavorites(favorites.filter((city) => city.id !== id));
  };

  const toggleFavorite = () => {
    if (isFavorite(meteo.id)) {
      removeFavorite(meteo.id);
    } else {
      saveFavorites([...favorites, { id: meteo.id, name: meteo.name }]);
    }
  };

  let content = null;

  if (!cityId) {
    content = (
      <div
        className="d-flex flex-column justify-content-center align-items-center text-center px-3"
        style={{ minHeight: "80vh" }}
      >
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
  } else if (loading) {
    content = (
      <div className="px-5 mt-4">
        <MySpinner />
      </div>
    );
  } else if (error) {
    content = (
      <div className="px-5 mt-4">
        <ErrorAlert message={error} />
      </div>
    );
  } else if (meteo && previsioni) {
    content = (
      <MyMeteoPage
        meteo={meteo}
        previsioni={previsioni}
        isFavorite={isFavorite(meteo.id)}
        onToggleFavorite={toggleFavorite}
      />
    );
  }

  return (
    <main>
      <Container fluid className="p-0 h-100">
        <Row className="g-0 h-100">
          <Col xs={12} md={4} lg={3} xl={2} h-100>
            <MySidebar
              favorites={favorites}
              selectedId={cityId}
              onRemove={removeFavorite}
            />
          </Col>
          <Col xs={12} md={8} lg={9} xl={10} className="h-100">
            {content}
          </Col>
        </Row>
      </Container>
    </main>
  );
};

export default MyMeteo;
