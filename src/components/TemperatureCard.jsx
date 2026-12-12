import { Row, Col } from "react-bootstrap";
import {
  WiSunrise,
  WiSunset,
  WiDaySunny,
  WiCloudy,
  WiRain,
  WiShowers,
  WiThunderstorm,
  WiSnow,
  WiFog,
} from "react-icons/wi";

const formatTime = (seconds, timezone) => {
  return new Date((seconds + timezone) * 1000).toLocaleTimeString("it-IT", {
    hour: "2-digit",
    minute: "2-digit",
    timezone: "UTC",
  });
};

const sunHours = (seconds) => {
  const now = Math.floor(Date.now() / 1000);
  const ore = Math.round(Math.abs(seconds - now) / 3600);

  let text;
  if (ore === 0) {
    text = "adesso";
  } else if (ore === 1 && seconds < now) {
    text = "1 ora fa";
  } else if (ore === 1) {
    text = "tra 1 ora";
  } else if (seconds < now) {
    text = `${ore} ore fa`;
  } else {
    text = `tra ${ore} ore`;
  }
  return text;
};

const weatherIcon = (weather) => {
  let icon;
  if (weather === "Clear") {
    icon = <WiDaySunny style={{ width: "70px", height: "70px" }} />;
  } else if (weather === "Clouds") {
    icon = <WiCloudy style={{ width: "70px", height: "70px" }} />;
  } else if (weather === "Rain") {
    icon = <WiRain style={{ width: "70px", height: "70px" }} />;
  } else if (weather === "Drizzle") {
    icon = <WiShowers style={{ width: "70px", height: "70px" }} />;
  } else if (weather === "Thunderstorm") {
    icon = <WiThunderstorm style={{ width: "70px", height: "70px" }} />;
  } else if (weather === "Snow") {
    icon = <WiSnow style={{ width: "70px", height: "70px" }} />;
  } else {
    icon = <WiFog style={{ width: "70px", height: "70px" }} />;
  }
  return icon;
};

const MyTemperatureCard = ({ meteo, previsioni }) => {
  const now = Math.floor(Date.now() / 1000);
  const sunrise = meteo.sys.sunrise;
  const sunset = meteo.sys.sunset;
  const tomorrow = previsioni.list[8];
  const country = new Intl.DisplayNames(["it"], { type: "region" }).of(
    meteo.sys.country,
  );

  return (
    <div
      className="p-4 rounded-4 mt-3"
      style={{ backgroundColor: "#FCEBDD", color: "#1e2a4a" }}
    >
      <div className="d-flex justify-content-between align-items-start">
        <p className="m-0 fs-4 fw-bold" style={{ color: "#1e2a4a" }}>
          {country}
        </p>
        <p className="m-0 fs-5">{formatTime(now, meteo.timezone)}</p>
      </div>

      <hr />

      <Row className="g-3">
        <Col xs={12} lg={6}>
          <p className="m-0 mb-2 fw-bold">Oggi</p>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <p className="m-0 fs-2 fw-bold">
                {meteo.main.temp.toFixed(0)} °C
              </p>
              <p className="m-0 small">{meteo.weather[0].description}</p>
            </div>
            {weatherIcon(meteo.weather[0].main)}
          </div>
          <hr />
        </Col>
        <Col xs={12} lg={6}>
          <p className="m-0 mb-2 fw-bold">Domani</p>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <p className="m-0 fs-2 fw-bold">
                {tomorrow.main.temp.toFixed(0)} °C
              </p>
              <p className="m-0 small">{tomorrow.weather[0].description}</p>
            </div>
            {weatherIcon(tomorrow.weather[0].main)}
          </div>
          <hr />
        </Col>
      </Row>

      <p className="fs-5 mb-3">Alba e tramonto</p>

      <Row className="g-3">
        <Col xs={12} lg={6}>
          <div
            className="d-flex align-items-center p-3 rounded-4 h-100 w-100"
            style={{ backgroundColor: "rgba(30, 42, 74, 0.07)" }}
          >
            <div>
              <WiSunrise
                className="me-3"
                style={{ width: "50px", height: "50px" }}
              />
            </div>
            <div className="d-flex flex-row align-items-center justify-content-between gap-1 w-100">
              <div className="flex-grow-1">
                <p className="m-0 small">Alba</p>
                <p className="m-0 fs-6 fw-bold">
                  {formatTime(sunrise, meteo.timezone)}
                </p>
              </div>
              <div>
                <p className="m-0 small text-end">{sunHours(sunrise)}</p>
              </div>
            </div>
          </div>
        </Col>
        <Col xs={12} lg={6}>
          <div
            className="d-flex align-items-center p-3 rounded-4 h-100 w-100"
            style={{ backgroundColor: "rgba(30, 42, 74, 0.07)" }}
          >
            <div>
              <WiSunset
                className="me-3"
                style={{ width: "50px", height: "50px" }}
              />
            </div>
            <div className="d-flex flex-row align-items-center justify-content-between gap-1 w-100">
              <div className="flex-grow-1">
                <p className="m-0 small">Tramonto</p>
                <p className="m-0 fs-6 fw-bold">
                  {formatTime(sunset, meteo.timezone)}
                </p>
              </div>
              <div>
                <p className="m-0 small text-end">{sunHours(sunset)}</p>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default MyTemperatureCard;
