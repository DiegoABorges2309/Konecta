import "./style/footerStyle.css"
import "./style/mainStyle.css"
import "./style/responsive.css"
import logo from "../img/logo-konecta.webp"
import img1 from "../img/pexels-cottonbro-4065864.webp"
import img2 from "../img/iaandhuman.webp"
import img3 from "../img/estadisticas.webp"
import img4 from "../img/beneficiosUsuarios.webp"
import img5 from "../img/postulantesTrabajando.webp"

import {Button} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function Landing() {
    const navigate = useNavigate();

    return(
        <section id={"init"}>
            {/*********************/}
            {/*ENCABEZADO*/}
            {/*********************/}

            <header>
                <div id={"logo"}>
                    <img src={logo}/>
                    <h1>Konecta</h1>
                </div>

                <div id={"urls"}>
                    <a className={"links"}>Inicio</a>
                    <a className={"links"}>Servicios</a>
                    <a className={"links"}>Contactos</a>
                    <a className={"links"}>¿Quienes Somos?</a>
                </div>

                <div id={"buttoms"}>
                    <Button id={"btonR"} onClick={() => navigate('/register')}>Registrar</Button>
                    <Button id={"btonI"} onClick={() => navigate('/login')}>Iniciar Sesion</Button>
                </div>
            </header>

            {/*********************/}
            {/*CUERPO*/}
            {/*********************/}

            <main id={"cuerpo"}>
                <section id={"inicio"}>
                    <h1 className={"titulos"} id={"primerTexto"}>
                        Tu próximo empleo
                        comienza aqui.
                    </h1>

                    <div id={"segundaMitad"}>
                        <h1 className={"titulos"} id={"segundoTexto"}>
                            Empresas y talentos
                        </h1>

                        <div id={"titulosConectados"}>
                            <h1 id={"tercerTexto"}>
                                Konectados
                            </h1>

                            <h1 className={"titulos"} id={"cuartoTexto"}>
                                de forma rápida y segura.
                            </h1>
                        </div>

                        <p>
                            En Konecta, creemos en el poder de la conexión. Somos una
                            plataforma que une a personas que buscan empleo con empresas
                            que necesitan talento calificado, de forma rápida, confiable y profesional.
                        </p>

                        <div id={"buttoms2"}>
                            <Button id={"btonB"} onClick={() => navigate('/register')}>Buscar Empleo</Button>
                            <Button id={"btonC"} onClick={() => navigate('/register')}>Contratar Talento</Button>
                        </div>
                    </div>
                </section>

                <section id={"beneficios"}>
                    <div id={"empresas"}>
                        <h1 className={"titulos"} id={"empresasPrimerTexto"}>
                            ¿Por qué usar nuestra plataforma?
                        </h1>
                        <p id={"text"}>
                            Descubra cómo optimizamos el proceso de selección y búsqueda de empleo con
                            herramientas eficientes y un enfoque profesional. Conozca los beneficios que
                            ofrecemos y cómo podemos aportar valor real a su empresa o carrera.
                        </p>

                        <div id={"cajas"}>
                            <div className={"cajaBeneficios"}>
                                <img src={img1}/>
                                <h6>
                                    Publicación gratuita de vacantes
                                </h6>
                                <p className={"textoBeneficios"}>
                                    Anuncie un numero limitado de  ofertas de trabajo de forma sencilla y sin costo.
                                </p>

                                <h6>
                                    Proceso de selección optimizado
                                </h6>
                                <p className={"textoBeneficios"}>
                                    Ahorre tiempo con herramientas que simplifican la búsqueda de candidatos.
                                </p>
                            </div>

                            <div className={"cajaBeneficios"}>
                                <h6 className={"textoPro"}>
                                    Potencia tu experiencia
                                    con el Plan Pro
                                </h6>
                                <img src={img2}/>
                                <h6>
                                    Usa la IA para optimizar procesos de seleccion de personal
                                </h6>
                                <p className={"textoBeneficios"}>
                                    La IA analiza cientos de perfiles en segundos, ahorrando tiempo y esfuerzo humano.
                                </p>
                                <p className={"textoBeneficios"} id={"textoPro2"}>
                                    Analiza cientos de perfiles en segundos, ahorrando tiempo y esfuerzo humano.
                                </p>
                            </div>

                            <div className={"cajaBeneficios"}>

                                <h6 className={"textoPro"}>
                                    ¿Ya eres Pro? Esto es para ti
                                </h6>
                                <img src={img3}/>
                                <h6>
                                    Publica ofertas ilimitadas
                                </h6>
                                <p className={"textoBeneficios"}>
                                    Con el Plan Pro puedes publicar todas las vacantes que necesites, sin límites.
                                </p>
                                <h6>
                                    Mayor visibilidad en resultados
                                </h6>
                                <p className={"textoBeneficios"}>
                                    Tus vacantes aparecen destacadas o primero en la lista, aumentando las postulaciones.
                                </p>

                            </div>
                        </div>
                    </div>

                    <div id={"postulantes"}>
                        <div>
                            <img src={img4}/>
                            <img src={img5}/>
                            <h1 id={"slogan"}>
                                Conecta con empresas reales, alcanza oportunidades reales.
                            </h1>
                        </div>

                        <div>
                            <h1 id={"tituloPostulantes"}>
                                Descubre todo lo que tenemos para impulsar tu carrera.
                            </h1>

                            <h4 className={"beneficiosP"}>
                                Postulación rápida y sencilla
                            </h4>
                            <p className={"textBeneficioPostulantes"}>
                                Envía tu perfil a múltiples vacantes sin procesos complicados.
                            </p>

                            <h4 className={"beneficiosP"}>
                                Mayor visibilidad ante empresas
                            </h4>
                            <p className={"textBeneficioPostulantes"}>
                                Haz que tu currículum llegue a reclutadores reales y empresas verificadas.
                            </p>

                            <h4 className={"beneficiosP"}>
                                Evaluaciones y pruebas de habilidades
                            </h4>
                            <p className={"textBeneficioPostulantes"}>
                                Demuestra tu potencial con evaluaciones opcionales que validan tu experiencia.
                            </p>

                            <h4 className={"beneficiosP"}>
                                Seguimiento de postulaciones
                            </h4>
                            <p className={"textBeneficioPostulantes"}>
                                Conoce el estado de cada postulación y recibe retroalimentación directa cuando sea posible.
                            </p>

                        </div>
                    </div>
                </section>

                <section id={"planes"}>

                </section>
            </main>
        </section>
    )
}

export default Landing;