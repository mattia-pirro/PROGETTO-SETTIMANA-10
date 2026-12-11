import { useState } from "react";
import { Container, Nav, Navbar, Form } from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router";
import { IoIosSearch } from "react-icons/io";
import { weatherUrl } from "../config";
import logo from "../assets/img/meteoIcon.png";

const MyNavbar = () => {
  const [text, setText] = useState("");
  const [error, setError] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const isMeteo = location.pathname.includes("/meteo");

  const textChange = (e) => {
    setText(e.target.value);
    setError(null);
  };

  const searchSubmit = async (e) => {
    e.preventDefault();
    const query = text.trim();

    if (query === "") {
      navigate("/meteo");
      return;
    }

    if (query.length < 3) {
      return;
    }

    try {
      const response = await fetch(weatherUrl("weather", { q: query }));
      if (response.status === 404) {
        setText("");
        navigate("/meteo/not-found");
        return;
      }
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      setText("");
      navigate(`/meteo/${data.id}`);
    } catch (err) {
      setError(err.message);
    }
  };

  let homeClass = "nav-link nav-pill-link rounded-pill px-3";
  if (isHome) {
    homeClass = homeClass + " active";
  }

  let meteoClass = "nav-link nav-pill-link rounded-pill px-3";
  if (isMeteo) {
    meteoClass = meteoClass + " active";
  }

  let errorText = null;
  if (error) {
    errorText = (
      <p className="m-0 mt-1 ms-3 small text-danger fw-bold">{error}</p>
    );
  }

  let content = null;
  if (isMeteo) {
    content = (
      <div className="mt-2 mt-md-0">
        <Form
          onSubmit={searchSubmit}
          className="d-flex align-items-center rounded-pill px-3 py-1 w-100"
          style={{ backgroundColor: "#FCEBDD" }}
        >
          <IoIosSearch className="fs-4 text-secondary me-2" />
          <Form.Control
            style={{ width: "220px" }}
            type="text"
            size="sm"
            placeholder="Cerca una città..."
            value={text}
            onChange={textChange}
            className="border-0 bg-transparent shadow-none p-0"
          />
        </Form>
        {errorText}
      </div>
    );
  }

  return (
    <header className="sticky-top">
      <Navbar
        expand="md"
        style={{ backgroundColor: "#5CCDCC" }}
        className="px-4"
      >
        <Container fluid className="px-4 py-2">
          <a
            href={location.pathname}
            className="navbar-brand d-flex align-items-center gap-2 me-4"
          >
            <img src={logo} alt="EpiWeather" style={{ height: "36px" }} />
            <span className="title-logo fw-bold">EpiWeather</span>
          </a>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto gap-2 my-2">
              <Link to="/" className={homeClass}>
                Home
              </Link>
              <Link to="/meteo" className={meteoClass}>
                Meteo
              </Link>
            </Nav>
            {content}
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default MyNavbar;
