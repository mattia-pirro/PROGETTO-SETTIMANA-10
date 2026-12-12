const MyWeatherMap = ({ meteo }) => {
  const latitudine = meteo.coord.lat;
  const longitudine = meteo.coord.lon;

  return (
    <div
      className="p-4 rounded-4 mt-3"
      style={{ backgroundColor: "#FCEBDD", color: "#1e2a4a" }}
    >
      <p className="fs-5 mb-3 fw-bold">Weather Map</p>
      <div className="rounded-4 overflow-hidden">
        <iframe
          title="Weather Map"
          src={`https://www.rainviewer.com/map.html?loc=${latitudine},${longitudine},8&oC=true&oCS=1&c=9&o=83&lm=1&layer=radar&sm=1&sn=1&ts=1`}
          className="w-100 d-block border-0"
          style={{ height: "60vh" }}
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

export default MyWeatherMap;
