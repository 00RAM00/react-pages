import React from 'react';
import './style.css'; // Asegúrate de tener un archivo CSS para los estilos

function App() {
  return (
    <div className="container">
      <header className="header">
        <div className="logo"></div> {/* Círculo de la izquierda */}
        <nav className="nav">
          <a href="#">INICIO</a>
          <a href="#">PROGRAMAS</a>
          <a href="#">CONTACTO</a>
        </nav>
      </header>

      <section className="main-content">
        <h2>SERVICIO NACIONAL DE APRENDIZAJE</h2>
        <p>CENTRO DE GESTIÓN DE MERCADO</p>
        <p>BOGOTÁ</p>

        <div className="grid-section">
          <div className="grid-item">ADSO</div>
          <div className="grid-item">REDES DE DATOS</div>
          <div className="grid-item">ANIMACIÓN 3D</div>
          <div className="grid-item">LOGISTICA</div>
          <div className="grid-item">MERCADO</div>
          <div className="grid-item">SISTEMAS</div>
        </div>

        <div className="form-section">
          <div className="input-group">
            <label htmlFor="nombre">NOMBRE</label>
            <input type="text" id="nombre" />
          </div>
          <div className="input-group">
            <label htmlFor="correo">CORREO</label>
            <input type="email" id="correo" />
          </div>
          <div className="input-group">
            <label htmlFor="mensaje">MENSAJE</label>
            <textarea id="mensaje"></textarea>
          </div>
          <button className="submit-button">ENVIAR</button>
        </div>
      </section>
    </div>
  );
}

export default App;