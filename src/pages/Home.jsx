import { Container, Row, Col, Card, Button } from 'react-bootstrap';

const Home = () => {
  const vuelosPrueba = [
    { id: 1, aerolinea: "Air SENA", origen: "Bogotá", destino: "Medellín", precio: 250000 },
    { id: 2, aerolinea: "Vuela Victor", origen: "Cali", destino: "Cartagena", precio: 320000 }
  ];

  return (
    <Container>
      <h2>Vuelos Disponibles</h2>
      <Row className="mt-3">
        {vuelosPrueba.map(v => (
          <Col key={v.id} md={6}>
            <Card className="mb-3 shadow-sm">
              <Card.Body>
                <Card.Title>{v.aerolinea}</Card.Title>
                <Card.Text>{v.origen} ➔ {v.destino}</Card.Text>
                <Button variant="primary">Ver Detalles</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};
export default Home;