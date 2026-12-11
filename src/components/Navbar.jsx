import { Container, Nav, Navbar, Form } from "react-bootstrap";
import { Link, useLocation } from "react-router";
import { IoIosSearch } from "react-icons/io";
import logo from "../assets/img/meteoIcon.png";

const MyNavbar = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const isMeteo = location.pathname.includes("/meteo");

  let homeClass = "nav-link nav-pill-link rounded-pill px-3";
  if (isHome) {
    homeClass = homeClass + " active";
  }

  let meteoClass = "nav-link nav-pill-link rounded-pill px-3";
  if (isMeteo) {
    meteoClass = meteoClass + " active";
  }

  let content = null;
  if (isMeteo) {
    content = (
      <Form
        className="d-flex align-items-center rounded-pill px-3 py-1 mt-2 mt-lg-0"
        style={{ backgroundColor: "#FCEBDD", width: "300px" }}
      >
        <IoIosSearch className="fs-4 text-secondary me-2" />
        <Form.Control
          type="text"
          size="sm"
          placeholder="Cerca una città..."
          className="border-0 bg-transparent shadow-none p-0"
        />
      </Form>
    );
  }

  return (
    <>
      <header className="sticky-top">
        <Navbar
          expand="lg"
          style={{ backgroundColor: "#5CCDCC" }}
          className="px-5"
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
              <Nav className="me-auto gap-2">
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
    </>
  );
};

export default MyNavbar;
