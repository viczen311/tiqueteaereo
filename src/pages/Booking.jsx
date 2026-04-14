import { useState } from 'react';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';

const Booking = () => {
  // Estado para los campos del formulario
  const [formData, setFormData] = useState({
    nombre: '',
    documento: ''
  });

  // Estado para mostrar mensajes al usuario
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje({ texto: '', tipo: '' });

    try {
      // ENVIAR DATOS AL BACKEND
      const response = await fetch('http://localhost:3001/api/reservar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMensaje({ texto: '¡Reserva guardada en la base de datos!', tipo: 'success' });
        // Limpiar el formulario
        setFormData({ nombre: '', documento: '' });
      } else {
        setMensaje({ texto: 'Error del servidor: ' + data.message, tipo: 'danger' });
      }
    } catch (error) {
      console.error("Error al conectar con el backend:", error);
      setMensaje({ texto: 'No se pudo conectar con el servidor (¿Está encendido el backend?)', tipo: 'danger' });
    }
  };

  return (
    <Container className="mt-4" style={{ maxWidth: '500px' }}>
      <Card className="p-4 shadow border-0">
        <h3 className="text-center mb-4">✈️ Nueva Reserva</h3>

        {mensaje.texto && (
          <Alert variant={mensaje.tipo}>
            {mensaje.texto}
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label className="fw-bold">Nombre Completo</Form.Label>
            <Form.Control
              type="text"
              placeholder="Ej: Victor Espinosa"
              value={formData.nombre}
              required
              onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label className="fw-bold">Número de Documento</Form.Label>
            <Form.Control
              type="text"
              placeholder="Cédula de ciudadanía"
              value={formData.documento}
              required
              onChange={(e) => setFormData({ ...formData, documento: e.target.value })}
            />
          </Form.Group>

          <Button variant="success" type="submit" className="w-100 fw-bold">
            Guardar en Base de Datos
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default Booking;