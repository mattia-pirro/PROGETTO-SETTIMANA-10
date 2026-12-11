import { Spinner } from "react-bootstrap";

const MySpinner = () => (
  <div className="m-0 w-100 d-flex justify-content-center">
    <Spinner
      animation="border"
      className="my-2"
      style={{ width: "60px", height: "60px", color: "#1e2a4a" }}
    ></Spinner>
  </div>
);

export default MySpinner;
