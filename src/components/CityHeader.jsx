import MyHeartButton from "./HeartButton";

const MyCityHeader = ({ name, isFavorite, onToggleFavorite }) => {
  const today = new Date();
  const month = today.toLocaleDateString("it-IT", {
    month: "long",
    year: "numeric",
  });
  const date = today.toLocaleDateString("it-IT", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="d-flex align-items-center justify-content-between gap-2 mb-3 w-100">
      <div className="d-flex align-items-center gap-3">
        <h2 className="m-0 fw-bold fs-1" style={{ color: "#1e2a4a" }}>
          {name}
        </h2>
        <MyHeartButton
          isFavorite={isFavorite}
          onToggle={onToggleFavorite}
          className="mt-0 mt-md-1"
        />
      </div>
      <div className="d-flex flex-column align-items-end">
        <div>
          <p className="m-0 fw-bold text-end" style={{ color: "#1e2a4a" }}>
            {month}
          </p>
        </div>
        <div>
          <p className="m-0 small text-secondary text-end">{date}</p>
        </div>
      </div>
    </div>
  );
};

export default MyCityHeader;
