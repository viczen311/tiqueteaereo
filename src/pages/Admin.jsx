import { useEffect, useState } from 'react';
import { Container, Table, Button, Badge } from 'react-bootstrap';

const Admin = () => {
  const [pasajeros, setPasajeros] = useState([]);

  // Petición al backend
  useEffect(() => {
    fetch('http://localhost:3001/api/pasajeros')
      .then(res => res.json())
      .then(data => setPasajeros(data))
      .catch(err => console.error("Error cargando pasajeros:", err));
  }, []);

  return (
    <Container className="mt-4">
      <h3>Panel de Administración</h3>
      <Table striped bordered hover className="mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Pasajero</th>
            <th>Estado</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {pasajeros.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.nombre}</td>
              <td><Badge bg="success">Registrado</Badge></td>
              <td><Button variant="danger" size="sm">Cancelar</Button></td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default Admin;