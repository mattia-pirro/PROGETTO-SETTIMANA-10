import { Container, Row, Col } from "react-bootstrap";
import {
  WiStrongWind,
  WiRain,
  WiThermometer,
  WiHumidity,
} from "react-icons/wi";
import MyCityHeader from "./CityHeader";
import MyInfoCard from "./InfoCard";
import MyTemperatureCard from "./TemperatureCard";
import MyWeatherMap from "./WeatherMap";
import MyPrevisionChart from "./PrevisionChart";

const MyMeteoPage = ({ meteo, previsioni, isFavorite, onToggleFavorite }) => {
  const now = previsioni.list[0];
  const next = previsioni.list[1];

  return (
    <Container fluid className="px-5 py-4 h-100">
      <MyCityHeader
        name={meteo.name}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
      />
      <Row className="g-3">
        <Col xs={12} md={6}>
          <MyInfoCard
            icon={<WiStrongWind style={{ width: "70px", height: "70px" }} />}
            title="Vento"
            value={meteo.wind.speed * 3.6}
            nextValue={now.wind.speed * 3.6}
            unit="km/h"
          />
        </Col>
        <Col xs={12} md={6}>
          <MyInfoCard
            icon={<WiRain style={{ width: "70px", height: "70px" }} />}
            title="Probabilità di pioggia"
            value={now.pop * 100}
            nextValue={next.pop * 100}
            unit="%"
          />
        </Col>
        <Col xs={12} md={6}>
          <MyInfoCard
            icon={<WiThermometer style={{ width: "70px", height: "70px" }} />}
            title="Temperatura"
            value={meteo.main.temp}
            nextValue={now.main.temp}
            unit="°C"
          />
        </Col>
        <Col xs={12} md={6}>
          <MyInfoCard
            icon={<WiHumidity style={{ width: "70px", height: "70px" }} />}
            title="Umidità"
            value={meteo.main.humidity}
            nextValue={now.main.humidity}
            unit="%"
          />
        </Col>
      </Row>
      <MyTemperatureCard meteo={meteo} previsioni={previsioni} />
      <MyPrevisionChart previsioni={previsioni} />
      <MyWeatherMap meteo={meteo} />
    </Container>
  );
};

export default MyMeteoPage;
