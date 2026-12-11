import { Alert } from "react-bootstrap";

const ErrorAlert = ({ message }) => (
  <div className="m-0 w-100">
    <Alert variant="danger" className="text-start">
      <strong>Errore: </strong>
      {message}
    </Alert>
  </div>
);

export default ErrorAlert;
