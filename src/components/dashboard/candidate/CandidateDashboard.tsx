import { useState, useEffect } from 'react';
import { Button, Card, Form, Modal, Badge, InputGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './candidateStyles.css';

interface JobOffer {
  id: string;
  title: string;
  company: string;
  department: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract';
  salary: string;
  description: string;
  requirements: string;
  postedDate: string;
  status: 'active' | 'closed';
  logo?: string;
}

interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  appliedDate: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
}

function CandidateDashboard() {
  const [jobOffers, setJobOffers] = useState<JobOffer[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedJob, setSelectedJob] = useState<JobOffer | null>(null);
  const [showJobModal, setShowJobModal] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [user, setUser] = useState<{name: string; email: string; userType: string} | null>(null);
  const [filterType, setFilterType] = useState<string>('all');
  const navigate = useNavigate();

  const [applyFormData, setApplyFormData] = useState({
    experience: '',
    education: '',
    skills: '',
    coverLetter: ''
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
        company: 'Tech Solutions Venezuela',
        department: 'Tecnología',
        location: 'Caracas, Venezuela',
        type: 'full-time',
        salary: '$800 - $1200 USD',
        description: 'Buscamos un desarrollador frontend apasionado con experiencia en React y TypeScript para unirse a nuestro equipo innovador. Ofrecemos un ambiente de trabajo dinámico y oportunidades de crecimiento profesional.',
        requirements: '3+ años de experiencia en React, TypeScript, CSS moderno. Conocimiento de state management (Redux, Context API). Experiencia con testing unitario.',
        postedDate: '2024-01-15',
        status: 'active'
      },
      {
        id: '2',
        title: 'Diseñador UX/UI',
        company: 'Creative Studio',
        department: 'Diseño',
        location: 'Remoto',
        type: 'contract',
        salary: '$600 - $900 USD',
        description: 'Buscamos un diseñador creativo con experiencia en productos digitales para ayudar a crear experiencias excepcionales para nuestros clientes.',
        requirements: '2+ años de experiencia en UX/UI, dominio de Figma, Adobe Creative Suite. Portafolio demostrable.',
        postedDate: '2024-01-10',
        status: 'active'
      },
      {
        id: '3',
        title: 'Desarrollador Backend',
        company: 'Data Systems Corp',
        department: 'Tecnología',
        location: 'Valencia, Venezuela',
        type: 'full-time',
        salary: '$900 - $1400 USD',
        description: 'Buscamos un desarrollador backend con experiencia en Node.js y bases de datos para construir APIs escalables.',
        requirements: '3+ años de experiencia en Node.js, Express, MongoDB/PostgreSQL. Conocimiento de microservicios.',
        postedDate: '2024-01-08',
        status: 'active'
      },
      {
        id: '4',
        title: 'Marketing Digital',
        company: 'Growth Agency',
        department: 'Marketing',
        location: 'Remoto',
        type: 'part-time',
        salary: '$400 - $600 USD',
        description: 'Buscamos un especialista en marketing digital para gestionar campañas y estrategias de crecimiento.',
        requirements: '2+ años de experiencia en marketing digital, SEO, SEM, redes sociales. Certificaciones en Google Ads.',
        postedDate: '2024-01-05',
        status: 'active'
      }
    ];
    setJobOffers(mockJobs);

    // Cargar aplicaciones del usuario (simulación)
    const mockApplications: Application[] = [
      {
        id: '1',
        jobId: '2',
        jobTitle: 'Diseñador UX/UI',
        company: 'Creative Studio',
        appliedDate: '2024-01-16',
        status: 'pending'
      }
    ];
    setApplications(mockApplications);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilterType(e.target.value);
  };

  const handleViewJob = (job: JobOffer) => {
    setSelectedJob(job);
    setShowJobModal(true);
  };

  const handleApply = (job: JobOffer) => {
    setSelectedJob(job);
    setShowApplyModal(true);
  };

  const handleApplyFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setApplyFormData({
      ...applyFormData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedJob) return;

    // Verificar si ya aplicó a este trabajo
    const alreadyApplied = applications.some(app => app.jobId === selectedJob.id);
    if (alreadyApplied) {
      alert('Ya has aplicado a esta oferta');
      return;
    }

    // Crear nueva aplicación
    const newApplication: Application = {
      id: Date.now().toString(),
      jobId: selectedJob.id,
      jobTitle: selectedJob.title,
      company: selectedJob.company,
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'pending'
    };

    setApplications([...applications, newApplication]);
    
    // Resetear formulario y cerrar modal
    setApplyFormData({
      experience: '',
      education: '',
      skills: '',
      coverLetter: ''
    });
    setShowApplyModal(false);
    setShowJobModal(false);
    
    alert('¡Postulación enviada con éxito!');
  };

  const hasApplied = (jobId: string) => {
    return applications.some(app => app.jobId === jobId);
  };

  const filteredJobs = jobOffers.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.department.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterType === 'all' || job.type === filterType;
    
    return matchesSearch && matchesFilter && job.status === 'active';
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge bg="warning">Pendiente</Badge>;
      case 'reviewed':
        return <Badge bg="info">En Revisión</Badge>;
      case 'accepted':
        return <Badge bg="success">Aceptado</Badge>;
      case 'rejected':
        return <Badge bg="danger">Rechazado</Badge>;
      default:
        return <Badge bg="secondary">Desconocido</Badge>;
    }
  };

  return (
    <div className="candidate-dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-left">
            <h1>Konecta Candidatos</h1>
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
        <div className="search-section">
          <h2>Buscar Empleo</h2>
          <div className="search-filters">
            <InputGroup className="search-bar">
              <Form.Control
                placeholder="Buscar por puesto, empresa o departamento..."
                value={searchTerm}
                onChange={handleSearch}
              />
              <Button variant="primary">
                🔍 Buscar
              </Button>
            </InputGroup>
            
            <Form.Select
              value={filterType}
              onChange={handleFilterChange}
              className="filter-select"
            >
              <option value="all">Todos los tipos</option>
              <option value="full-time">Tiempo Completo</option>
              <option value="part-time">Medio Tiempo</option>
              <option value="contract">Por Contrato</option>
            </Form.Select>
          </div>
        </div>

        <div className="content-section">
          <div className="jobs-section">
            <h3>Ofertas Disponibles ({filteredJobs.length})</h3>
            <div className="jobs-grid">
              {filteredJobs.map(job => (
                <Card key={job.id} className="job-card">
                  <Card.Body>
                    <div className="job-header">
                      <div className="company-info">
                        <div className="company-logo">
                          {job.company.charAt(0)}
                        </div>
                        <div>
                          <Card.Title>{job.title}</Card.Title>
                          <Card.Subtitle className="company-name">
                            {job.company}
                          </Card.Subtitle>
                        </div>
                      </div>
                      <Badge bg="success">Activa</Badge>
                    </div>
                    
                    <div className="job-details">
                      <div className="detail-item">
                        <span className="detail-label">Departamento:</span>
                        <span>{job.department}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Ubicación:</span>
                        <span>{job.location}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Tipo:</span>
                        <Badge bg="info">{job.type}</Badge>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Salario:</span>
                        <span className="salary">{job.salary}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Publicada:</span>
                        <span>{job.postedDate}</span>
                      </div>
                    </div>
                    
                    <Card.Text className="job-description">
                      {job.description.substring(0, 120)}...
                    </Card.Text>
                    
                    <div className="job-actions">
                      <Button 
                        variant="outline-primary" 
                        size="sm"
                        onClick={() => handleViewJob(job)}
                      >
                        Ver Detalles
                      </Button>
                      {hasApplied(job.id) ? (
                        <Button variant="secondary" size="sm" disabled>
                          Ya Aplicado
                        </Button>
                      ) : (
                        <Button 
                          variant="primary" 
                          size="sm"
                          onClick={() => handleApply(job)}
                        >
                          Aplicar Ahora
                        </Button>
                      )}
                    </div>
                  </Card.Body>
                </Card>
              ))}
            </div>
          </div>

          <div className="applications-section">
            <h3>Mis Postulaciones ({applications.length})</h3>
            {applications.length === 0 ? (
              <Card className="empty-state">
                <Card.Body className="text-center">
                  <p>Aún no has aplicado a ninguna oferta</p>
                  <p>Explora las ofertas disponibles y postula a las que te interesen</p>
                </Card.Body>
              </Card>
            ) : (
              <div className="applications-list">
                {applications.map(application => (
                  <Card key={application.id} className="application-card">
                    <Card.Body>
                      <div className="application-header">
                        <div>
                          <Card.Title className="mb-1">{application.jobTitle}</Card.Title>
                          <Card.Subtitle className="text-muted">
                            {application.company}
                          </Card.Subtitle>
                        </div>
                        {getStatusBadge(application.status)}
                      </div>
                      <div className="application-details">
                        <p className="mb-1">
                          <strong>Fecha de postulación:</strong> {application.appliedDate}
                        </p>
                      </div>
                    </Card.Body>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Modal para ver detalles del trabajo */}
      <Modal show={showJobModal} onHide={() => setShowJobModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{selectedJob?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedJob && (
            <div>
              <div className="modal-job-header">
                <div className="company-info">
                  <div className="company-logo large">
                    {selectedJob.company.charAt(0)}
                  </div>
                  <div>
                    <h4>{selectedJob.company}</h4>
                    <p className="text-muted">{selectedJob.location}</p>
                  </div>
                </div>
                <div className="job-meta">
                  <Badge bg="info">{selectedJob.type}</Badge>
                  <p className="salary mb-0">{selectedJob.salary}</p>
                </div>
              </div>
              
              <div className="job-details-section">
                <h5>Descripción del Puesto</h5>
                <p>{selectedJob.description}</p>
                
                <h5>Requisitos</h5>
                <p>{selectedJob.requirements}</p>
                
                <div className="job-info-grid">
                  <div>
                    <strong>Departamento:</strong> {selectedJob.department}
                  </div>
                  <div>
                    <strong>Publicado:</strong> {selectedJob.postedDate}
                  </div>
                </div>
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowJobModal(false)}>
            Cerrar
          </Button>
          {selectedJob && !hasApplied(selectedJob.id) && (
            <Button 
              variant="primary" 
              onClick={() => {
                setShowJobModal(false);
                handleApply(selectedJob);
              }}
            >
              Aplicar a este Puesto
            </Button>
          )}
        </Modal.Footer>
      </Modal>

      {/* Modal para aplicar */}
      <Modal show={showApplyModal} onHide={() => setShowApplyModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Postular a: {selectedJob?.title}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmitApplication}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Experiencia Relevante</Form.Label>
              <Form.Control
                as="textarea"
                name="experience"
                value={applyFormData.experience}
                onChange={handleApplyFormChange}
                rows={3}
                placeholder="Describe tu experiencia relevante para este puesto..."
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Educación</Form.Label>
              <Form.Control
                as="textarea"
                name="education"
                value={applyFormData.education}
                onChange={handleApplyFormChange}
                rows={2}
                placeholder="Tu formación académica..."
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Habilidades</Form.Label>
              <Form.Control
                as="textarea"
                name="skills"
                value={applyFormData.skills}
                onChange={handleApplyFormChange}
                rows={2}
                placeholder="Tus habilidades principales..."
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Carta de Presentación</Form.Label>
              <Form.Control
                as="textarea"
                name="coverLetter"
                value={applyFormData.coverLetter}
                onChange={handleApplyFormChange}
                rows={4}
                placeholder="¿Por qué te interesa este puesto y por qué serías un buen candidato?"
                required
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowApplyModal(false)}>
              Cancelar
            </Button>
            <Button type="submit" variant="primary">
              Enviar Postulación
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
}

export default CandidateDashboard;
