import { Spinner } from "react-bootstrap";

export const Loader = ({ label = "Cargando..." }) => {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ height: "50vh" }}
    >
      <Spinner animation="border" variant="info" role="status">
        <span className="visually-hidden">{label}</span>
      </Spinner>
    </div>
  );
};
