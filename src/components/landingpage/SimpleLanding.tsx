import { useNavigate } from "react-router-dom";

function SimpleLanding() {
    const navigate = useNavigate();

    return (
        <div style={{ 
            minHeight: '100vh', 
            background: 'linear-gradient(135deg, #157582 0%, #00233E 100%)',
            color: 'white',
            padding: '20px'
        }}>
            <header style={{ 
                backgroundColor: 'white', 
                color: '#00233E',
                padding: '20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderRadius: '10px',
                marginBottom: '40px'
            }}>
                <h1 style={{ margin: 0, fontSize: '32px' }}>Konecta</h1>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button 
                        onClick={() => navigate('/register')}
                        style={{
                            backgroundColor: 'transparent',
                            color: '#00233E',
                            border: '1px solid #00233E',
                            padding: '10px 20px',
                            borderRadius: '5px',
                            cursor: 'pointer'
                        }}
                    >
                        Registrar
                    </button>
                    <button 
                        onClick={() => navigate('/login')}
                        style={{
                            background: 'linear-gradient(135deg, #2E98A7 0%, #0A8A9C 100%)',
                            color: 'white',
                            border: 'none',
                            padding: '10px 20px',
                            borderRadius: '5px',
                            cursor: 'pointer'
                        }}
                    >
                        Iniciar Sesión
                    </button>
                </div>
            </header>

            <main style={{ textAlign: 'center', padding: '40px 20px' }}>
                <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>
                    Tu próximo empleo comienza aquí
                </h1>
                <p style={{ fontSize: '20px', marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px' }}>
                    En Konecta, creemos en el poder de la conexión. Somos una plataforma que une a personas que buscan empleo con empresas que necesitan talento calificado.
                </p>
                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                    <button 
                        onClick={() => navigate('/register')}
                        style={{
                            backgroundColor: 'white',
                            color: '#00233E',
                            border: 'none',
                            padding: '15px 30px',
                            borderRadius: '10px',
                            fontSize: '16px',
                            cursor: 'pointer'
                        }}
                    >
                        Buscar Empleo
                    </button>
                    <button 
                        onClick={() => navigate('/register')}
                        style={{
                            background: 'linear-gradient(135deg, #2E98A7 0%, #0A8A9C 100%)',
                            color: 'white',
                            border: 'none',
                            padding: '15px 30px',
                            borderRadius: '10px',
                            fontSize: '16px',
                            cursor: 'pointer'
                        }}
                    >
                        Contratar Talento
                    </button>
                </div>
            </main>
        </div>
    );
}

export default SimpleLanding;
