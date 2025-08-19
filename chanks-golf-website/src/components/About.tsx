import picture2 from '../assets/picture-2.jpg'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-content">
          <div className="about-text">
            <h2>✅ Lo que hacemos por tu marca:</h2>
            <ul>
              <li>Organización completa de torneos</li>
              <li>Publicidad y branding en campo</li>
              <li>Kits de bienvenida personalizados</li>
              <li>Cobertura de foto y video profesional</li>
              <li>Activaciones para patrocinadores</li>
            </ul>
          </div>
          
          <div className="about-image">
            <img src={picture2} alt="Servicios de Chanks Golf" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default About 