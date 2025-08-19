const Hero = () => {
  return (
    <section id="inicio" className="hero">
      <div className="hero-container">
        <div className="hero-text-content">
          <h1 className="hero-title">CHANKS GOLF</h1>
          <p className="hero-subtitle">Experiencias de golf hechas a tu medida</p>
          <p className="hero-description">
            En Chanks Golf organizamos torneos empresariales y eventos exclusivos para fortalecer relaciones, posicionar marcas y crear recuerdos inolvidables.
          </p>
          <p className="hero-description">
            Desde grupos privados de 20 personas hasta torneos de 200 jugadores, cuidamos cada detalle para que vivas una experiencia de primer nivel.
          </p>
          
          <div className="hero-buttons">
            <a href="#contacto" className="btn btn-primary">Agendar Evento</a>
            <a href="#servicios" className="btn btn-secondary">Ver Servicios</a>
          </div>
        </div>
        
        <div className="hero-features">
          <h3>✅ Lo que hacemos por tu marca:</h3>
          <ul>
            <li>Organización completa de torneos</li>
            <li>Publicidad y branding en campo</li>
            <li>Kits de bienvenida personalizados</li>
            <li>Cobertura de foto y video profesional</li>
            <li>Activaciones para patrocinadores</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Hero 