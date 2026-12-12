const MyInfoCard = ({ icon, title, value, nextValue, unit }) => {
  const difference = nextValue - value;

  let symbol;
  if (difference > 0) {
    symbol = <span className="text-success ms-1 fs-5">↑</span>;
  } else if (difference < 0) {
    symbol = <span className="text-danger ms-1 fs-5">↓</span>;
  } else {
    symbol = <span className="text-primary ms-1 fs-5">=</span>;
  }

  return (
    <div
      className="d-flex align-items-center p-4 rounded-4 ps-3 h-100"
      style={{ backgroundColor: "#FCEBDD", color: "#1e2a4a" }}
    >
      <div className="me-3">{icon}</div>
      <div className="d-flex flex-column flex-sm-row align-items-sm-center flex-md-column align-items-md-start flex-lg-row align-items-lg-center flex-grow-1 gap-1">
        <div className="flex-grow-1">
          <p className="m-0 text-secondary small">{title}</p>
          <p className="m-0 fw-bold fs-6">
            {value.toFixed(1)}
            {unit}
          </p>
        </div>
        <p className="m-0 text-secondary small">
          {Math.abs(difference).toFixed(1)}
          {unit}
          {symbol}
        </p>
      </div>
    </div>
  );
};

export default MyInfoCard;
