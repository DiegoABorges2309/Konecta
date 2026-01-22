import './style/styleLogin.css'


const pushSingin = () =>{
    const container = document.querySelector(".container")
    container?.classList.add("toggle")
}

function login(){
    return (
        <div id={"ini"}>
            <div id={"body"}>
                <div id={"contenedor"}>
                    <div className="container-form">
                        <form className="sign-in" action="/login" method="POST">
                            <img src="/static/img/logo.png" alt="Logo de la página" className="logo"/>
                            <h2>Iniciar Sesión</h2>
                            <span>Use su nombre de usuario y contraseña</span>
                            <div className="container-input">
                                <ion-icon name="person-outline"></ion-icon>
                                <input type="text" name="name" placeholder="Usuario" required/>
                            </div>
                            <div className="container-input">
                                <ion-icon name="lock-closed-outline"></ion-icon>
                                <input type="password" name="password" placeholder="Contraseña" required/>
                            </div>
                            <a href="#">¿Olvidaste tu contraseña?</a>
                            <div className="button">
                                <button className="button">INICIAR SESIÓN</button>
                            </div>
                        </form>
                    </div>

                    <div className="container-form">
                        <form className="sign-up">
                            <img src="/static/img/logo.png" alt="Logo de la página" className="logo"/>
                            <h2>Registrarse</h2>
                            <span>Use un nombre de usuario para registrarse</span>

                            <div className="container-input">
                                <ion-icon name="person-outline"></ion-icon>
                                <input type="text" name="name" placeholder="Usuario" required/>
                            </div>
                            <div className="container-input">
                                <ion-icon name="mail-outline"></ion-icon>
                                <input type="text" name="email" placeholder="Email" required/>
                            </div>
                            <div className="container-input">
                                <ion-icon name="lock-closed-outline"></ion-icon>
                                <input type="password" name="password" placeholder="Contraseña" required/>
                            </div>
                            <button className="button">REGISTRARSE</button>
                        </form>
                    </div>

                    <div className="container-welcome">
                        <div className="welcome-sign-up welcome">
                            <h3>¡Bienvenido a Konecta!</h3>
                            <p>Tu próximo empleo te está esperando. Inicia sesión y haz que suceda.</p>
                            <button className="button" id="btn-sign-up" onClick={pushSingin}>Registrarse</button>
                        </div>
                        <div className="welcome-sign-in welcome">
                            <h3>¿Nuevo por aquí?</h3>
                            <p>Regístrate y empieza a construir tu futuro. Encuentra las mejores oportunidades laborales,
                                postúlate fácilmente y haz crecer tu carrera desde hoy.</p>
                            <button className="button" id="btn-sign-in">Iniciar Sesión</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default login;