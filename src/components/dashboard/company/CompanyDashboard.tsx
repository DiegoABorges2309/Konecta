import { useState, useEffect } from 'react';
import { Button, Card, Form, Modal, Table, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './companyStyles.css';

interface JobOffer {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract';
  salary: string;
  description: string;
  requirements: string;
  postedDate: string;
  applicants: Applicant[];
  status: 'active' | 'closed';
}

interface Applicant {
  id: string;
  name: string;
  email: string;
  phone: string;
  experience: string;
  education: string;
  skills: string;
  appliedDate: string;
  resume: string;
}

function CompanyDashboard() {
  const [jobOffers, setJobOffers] = useState<JobOffer[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [showApplicantsModal, setShowApplicantsModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState<JobOffer | null>(null);
  const [editingJob, setEditingJob] = useState<JobOffer | null>(null);
  const [user, setUser] = useState<{name: string; email: string; userType: string} | null>(null);
  const navigate = useNavigate();

  const [formData, setFormData] = useState<{
    title: string;
    department: string;
    location: string;
    type: 'full-time' | 'part-time' | 'contract';
    salary: string;
    description: string;
    requirements: string;
  }>({
    title: '',
    department: '',
    location: '',
    type: 'full-time' as const,
    salary: '',
    description: '',
    requirements: ''
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
      return;
    }
    setUser(JSON.parse(userData));
    
    // Cargar ofertas de trabajo (simulación)
    const mockJobs: JobOffer[] = [
      {
        id: '1',
        title: 'Desarrollador Frontend',
        department: 'Tecnología',
        location: 'Caracas, Venezuela',
        type: 'full-time',
        salary: '$800 - $1200 USD',
        description: 'Buscamos un desarrollador frontend con experiencia en React y TypeScript.',
        requirements: '3+ años de experiencia en React, TypeScript, CSS moderno.',
        postedDate: '2024-01-15',
        status: 'active',
        applicants: [
          {
            id: '1',
            name: 'Juan Pérez',
            email: 'juan@email.com',
            phone: '+58 414 123 4567',
            experience: '3 años en React',
            education: 'Ingeniería en Sistemas',
            skills: 'React, TypeScript, Node.js',
            appliedDate: '2024-01-16',
            resume: 'resume_juan_perez.pdf'
          },
          {
            id: '2',
            name: 'María González',
            email: 'maria@email.com',
            phone: '+58 424 987 6543',
            experience: '5 años en desarrollo web',
            education: 'Licenciatura en Computación',
            skills: 'React, Vue.js, CSS, JavaScript',
            appliedDate: '2024-01-17',
            resume: 'resume_maria_gonzalez.pdf'
          }
        ]
      },
      {
        id: '2',
        title: 'Diseñador UX/UI',
        department: 'Diseño',
        location: 'Remoto',
        type: 'contract',
        salary: '$600 - $900 USD',
        description: 'Buscamos un diseñador creativo con experiencia en productos digitales.',
        requirements: '2+ años de experiencia en UX/UI, Figma, Adobe Creative Suite.',
        postedDate: '2024-01-10',
        status: 'active',
        applicants: []
      }
    ];
    setJobOffers(mockJobs);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingJob) {
      // Editar oferta existente
      setJobOffers(jobOffers.map(job => 
        job.id === editingJob.id 
          ? { ...job, ...formData }
          : job
      ));
      setEditingJob(null);
    } else {
      // Crear nueva oferta
      const newJob: JobOffer = {
        id: Date.now().toString(),
        ...formData,
        postedDate: new Date().toISOString().split('T')[0],
        applicants: [],
        status: 'active'
      };
      setJobOffers([...jobOffers, newJob]);
    }
    
    setFormData({
      title: '',
      department: '',
      location: '',
      type: 'full-time',
      salary: '',
      description: '',
      requirements: ''
    });
    setShowModal(false);
  };

  const handleEdit = (job: JobOffer) => {
    setEditingJob(job);
    setFormData({
      title: job.title,
      department: job.department,
      location: job.location,
      type: job.type,
      salary: job.salary,
      description: job.description,
      requirements: job.requirements
    });
    setShowModal(true);
  };

  const handleDelete = (jobId: string) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta oferta?')) {
      setJobOffers(jobOffers.filter(job => job.id !== jobId));
    }
  };

  const handleViewApplicants = (job: JobOffer) => {
    setSelectedJob(job);
    setShowApplicantsModal(true);
  };

  const toggleJobStatus = (jobId: string) => {
    setJobOffers(jobOffers.map(job => 
      job.id === jobId 
        ? { ...job, status: job.status === 'active' ? 'closed' : 'active' }
        : job
    ));
  };

  return (
    <div className="company-dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-left">
            <h1>Konecta Empresas</h1>
            <p>Bienvenido, {user?.name}</p>
          </div>
          <div className="header-right">
            <Button variant="outline-primary" onClick={handleLogout}>
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-actions">
          <h2>Mis Ofertas de Trabajo</h2>
          <Button 
            variant="primary" 
            onClick={() => {
              setEditingJob(null);
              setFormData({
                title: '',
                department: '',
                location: '',
                type: 'full-time',
                salary: '',
                description: '',
                requirements: ''
              });
              setShowModal(true);
            }}
          >
            + Nueva Oferta
          </Button>
        </div>

        <div className="jobs-grid">
          {jobOffers.map(job => (
            <Card key={job.id} className="job-card">
              <Card.Body>
                <div className="job-header">
                  <Card.Title>{job.title}</Card.Title>
                  <Badge bg={job.status === 'active' ? 'success' : 'secondary'}>
                    {job.status === 'active' ? 'Activa' : 'Cerrada'}
                  </Badge>
                </div>
                
                <Card.Subtitle className="mb-2 text-muted">
                  {job.department} • {job.location}
                </Card.Subtitle>
                
                <div className="job-details">
                  <p><strong>Tipo:</strong> {job.type}</p>
                  <p><strong>Salario:</strong> {job.salary}</p>
                  <p><strong>Postulantes:</strong> {job.applicants.length}</p>
                  <p><strong>Publicada:</strong> {job.postedDate}</p>
                </div>
                
                <Card.Text className="job-description">
                  {job.description.substring(0, 100)}...
                </Card.Text>
                
                <div className="job-actions">
                  <Button 
                    variant="info" 
                    size="sm"
                    onClick={() => handleViewApplicants(job)}
                    disabled={job.applicants.length === 0}
                  >
                    Ver Postulantes ({job.applicants.length})
                  </Button>
                  <Button 
                    variant="warning" 
                    size="sm"
                    onClick={() => handleEdit(job)}
                  >
                    Editar
                  </Button>
                  <Button 
                    variant={job.status === 'active' ? 'secondary' : 'success'} 
                    size="sm"
                    onClick={() => toggleJobStatus(job.id)}
                  >
                    {job.status === 'active' ? 'Cerrar' : 'Reabrir'}
                  </Button>
                  <Button 
                    variant="danger" 
                    size="sm"
                    onClick={() => handleDelete(job.id)}
                  >
                    Eliminar
                  </Button>
                </div>
              </Card.Body>
            </Card>
          ))}
        </div>
      </main>

      {/* Modal para crear/editar oferta */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {editingJob ? 'Editar Oferta de Trabajo' : 'Nueva Oferta de Trabajo'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Título del Puesto</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Departamento</Form.Label>
              <Form.Control
                type="text"
                name="department"
                value={formData.department}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Ubicación</Form.Label>
              <Form.Control
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Tipo de Contrato</Form.Label>
              <Form.Select
                name="type"
                value={formData.type}
                onChange={handleInputChange}
              >
                <option value="full-time">Tiempo Completo</option>
                <option value="part-time">Medio Tiempo</option>
                <option value="contract">Por Contrato</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Rango Salarial</Form.Label>
              <Form.Control
                type="text"
                name="salary"
                value={formData.salary}
                onChange={handleInputChange}
                placeholder="Ej: $800 - $1200 USD"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Descripción</Form.Label>
              <Form.Control
                as="textarea"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Requisitos</Form.Label>
              <Form.Control
                as="textarea"
                name="requirements"
                value={formData.requirements}
                onChange={handleInputChange}
                rows={3}
                required
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancelar
            </Button>
            <Button type="submit" variant="primary">
              {editingJob ? 'Guardar Cambios' : 'Crear Oferta'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Modal para ver postulantes */}
      <Modal show={showApplicantsModal} onHide={() => setShowApplicantsModal(false)} size="xl">
        <Modal.Header closeButton>
          <Modal.Title>
            Postulantes para: {selectedJob?.title}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedJob?.applicants.length === 0 ? (
            <p>No hay postulantes para esta oferta aún.</p>
          ) : (
            <Table striped hover responsive>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Teléfono</th>
                  <th>Experiencia</th>
                  <th>Educación</th>
                  <th>Habilidades</th>
                  <th>Fecha de Postulación</th>
                  <th>Currículum</th>
                </tr>
              </thead>
              <tbody>
                {selectedJob?.applicants.map(applicant => (
                  <tr key={applicant.id}>
                    <td>{applicant.name}</td>
                    <td>{applicant.email}</td>
                    <td>{applicant.phone}</td>
                    <td>{applicant.experience}</td>
                    <td>{applicant.education}</td>
                    <td>{applicant.skills}</td>
                    <td>{applicant.appliedDate}</td>
                    <td>
                      <Button variant="link" size="sm">
                        Descargar CV
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowApplicantsModal(false)}>
            Cerrar
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default CompanyDashboard;
