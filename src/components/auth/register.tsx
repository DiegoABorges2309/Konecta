import { useState } from 'react';
import { Button, Form, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './authStyles.css';

interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  userType: 'company' | 'candidate';
  companyName?: string;
  phone?: string;
}

function Register() {
  const [formData, setFormData] = useState<RegisterData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'candidate',
    companyName: '',
    phone: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden');
      setLoading(false);
      return;
    }

    // Simulación de registro
    setTimeout(() => {
      // Guardar datos de usuario en localStorage (simulación)
      localStorage.setItem('user', JSON.stringify({
        name: formData.name,
        email: formData.email,
        userType: formData.userType,
        companyName: formData.companyName,
        phone: formData.phone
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
          <h2>Crear Cuenta</h2>
          <p>Únete a la comunidad Konecta</p>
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
            <Form.Label>
              {formData.userType === 'company' ? 'Nombre de la Empresa' : 'Nombre Completo'}
            </Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder={formData.userType === 'company' ? 'Nombre de tu empresa' : 'Tu nombre completo'}
              required
            />
          </Form.Group>

          {formData.userType === 'company' && (
            <Form.Group className="mb-3">
              <Form.Label>Sitio Web (Opcional)</Form.Label>
              <Form.Control
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="www.miempresa.com"
              />
            </Form.Group>
          )}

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
            <Form.Label>Teléfono (Opcional)</Form.Label>
            <Form.Control
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+58 414 123 4567"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Mínimo 6 caracteres"
              minLength={6}
              required
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>Confirmar Contraseña</Form.Label>
            <Form.Control
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Repite tu contraseña"
              required
            />
          </Form.Group>

          <Button
            variant="primary"
            type="submit"
            className="w-100 auth-button"
            disabled={loading}
          >
            {loading ? 'Creando cuenta...' : 'Crear Cuenta'}
          </Button>
        </Form>

        <div className="auth-footer">
          <p>
            ¿Ya tienes cuenta?{' '}
            <span className="auth-link" onClick={() => navigate('/login')}>
              Inicia sesión aquí
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
