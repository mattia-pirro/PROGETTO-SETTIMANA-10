import { useState } from "react";
import { useNavigate } from "react-router";
import { FaHeart, FaChevronDown, FaChevronUp } from "react-icons/fa";

const MySidebar = ({ favorites, selectedId, onRemove }) => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const toggleOpen = () => {
    setOpen(!open);
  };

  let arrow = <FaChevronDown />;
  if (open) {
    arrow = <FaChevronUp />;
  }

  let content = null;
  if (open) {
    if (favorites.length === 0) {
      content = (
        <div>
          <p
            className="m-0 small fst-italic mx-4 mx-md-0 mt-2"
            style={{ color: "#1e2a4a" }}
          >
            Nessuna città tra i preferiti
          </p>
        </div>
      );
    } else {
      content = (
        <ul className="list-unstyled m-0 d-flex flex-column gap-2 mx-4 mx-md-0 mt-3">
          {favorites.map((city) => {
            let cityClass =
              "nav-pill-link rounded-pill d-flex align-items-center justify-content-between px-3 py-2";
            if (city.id === Number(selectedId)) {
              cityClass = cityClass + " active";
            }

            const openCity = () => {
              navigate(`/meteo/${city.id}`);
            };

            const removeCity = (e) => {
              e.stopPropagation();
              onRemove(city.id);
            };

            return (
              <li
                key={city.id}
                className={cityClass}
                style={{ cursor: "pointer" }}
                onClick={openCity}
              >
                <span className="fw-bold">{city.name}</span>
                <button
                  type="button"
                  className="btn shadow-none border-0 p-0"
                  onClick={removeCity}
                >
                  <FaHeart className="mb-1" style={{ color: "#1e2a4a" }} />
                </button>
              </li>
            );
          })}
        </ul>
      );
    }
  }

  return (
    <aside
      className="h-100 p-4 border-end border-bottom"
      style={{ backgroundColor: "#E6F6F5" }}
    >
      <div className="d-flex justify-content-between align-items-center mx-4 mx-md-0">
        <h5 className="m-0 fw-bold me-2" style={{ color: "#1e2a4a" }}>
          Città preferite
        </h5>
        <button
          type="button"
          className="btn shadow-none border-0 p-0"
          style={{ color: "#1e2a4a" }}
          onClick={toggleOpen}
        >
          {arrow}
        </button>
      </div>
      {content}
    </aside>
  );
};

export default MySidebar;
