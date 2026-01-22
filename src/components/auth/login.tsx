import { useState } from 'react';
import { Button, Form, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './authStyles.css';

interface LoginData {
  email: string;
  password: string;
  userType: 'company' | 'candidate';
}

function Login() {
  const [formData, setFormData] = useState<LoginData>({
    email: '',
    password: '',
    userType: 'candidate'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulación de autenticación
    setTimeout(() => {
      // Guardar datos de usuario en localStorage (simulación)
      localStorage.setItem('user', JSON.stringify({
        email: formData.email,
        userType: formData.userType,
        name: formData.email.split('@')[0]
      }));

      // Redirigir según el tipo de usuario
      if (formData.userType === 'company') {
        navigate('/dashboard/company');
      } else {
        navigate('/dashboard/candidate');
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Iniciar Sesión</h2>
          <p>Bienvenido de vuelta a Konecta</p>
        </div>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Tipo de Usuario</Form.Label>
            <Form.Select
              name="userType"
              value={formData.userType}
              onChange={handleChange}
              required
            >
              <option value="candidate">Busco Empleo</option>
              <option value="company">Empresa/RRHH</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Correo Electrónico</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="tu@email.com"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Tu contraseña"
              required
            />
          </Form.Group>

          <Button
            variant="primary"
            type="submit"
            className="w-100 auth-button"
            disabled={loading}
          >
            {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
          </Button>
        </Form>

        <div className="auth-footer">
          <p>
            ¿No tienes cuenta?{' '}
            <span className="auth-link" onClick={() => navigate('/register')}>
              Regístrate aquí
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
