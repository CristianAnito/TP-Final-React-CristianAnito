import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Item } from "../Item/Item";
import "./ItemList.css";

export const ItemList = ({ games }) => {
  if (!games.length) {
    return <p>No hay juegos disponibles.</p>;
  }

  return (
    <Container fluid className="px-0 mt-4">
      <Row className="g-4">
        {games.map((game) => (
          <Col
            key={game.id}
            xs={12}
            md={6}
            lg={4}
            className="d-flex"
          >
            <Link to={`/games/${game.id}`} className="game-card-link w-100">
              <Item {...game}>
                <span className="btn bg-primary primary item-view-btn">
                  Ver producto
                </span>
              </Item>
            </Link>
          </Col>
        ))}
      </Row>
    </Container>
  );
};
