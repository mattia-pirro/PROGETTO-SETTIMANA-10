import notFound from "../assets/img/notfound.png";

const MyNotFound = () => {
  return (
    <main
      className="d-flex justify-content-center align-items-center bg-white"
      style={{ height: "85vh" }}
    >
      <img
        src={notFound}
        alt="Città non trovata"
        className="w-100 h-100"
        style={{ objectFit: "contain" }}
      />
    </main>
  );
};

export default MyNotFound;
