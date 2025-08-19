import icon1 from '../assets/icons/icon-1.png'
import icon2 from '../assets/icons/icon-2.png'
import icon3 from '../assets/icons/icon-3.png'
import icon4 from '../assets/icons/icon-4.png'

const Services = () => {
  return (
    <section id="servicios" className="services">
      <div className="services-container">
        <div className="section-header">
          <h2>🛠 SERVICIOS</h2>
          <p>Todo lo que podemos hacer por ti</p>
        </div>
        
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">
              <img src={icon1} alt="Organización de Torneos" />
            </div>
            <h3>Organización de Torneos</h3>
            <ul>
              <li>Eventos de 20 a 200 personas</li>
              <li>Planeación y ejecución completa</li>
              <li>Coordinación con campos de golf</li>
              <li>Staff, registro, scorecards y premiación</li>
            </ul>
          </div>
          
          <div className="service-card">
            <div className="service-icon">
              <img src={icon2} alt="Publicidad en Campo" />
            </div>
            <h3>Publicidad en Campo</h3>
            <ul>
              <li>Lonas, carpas, carritos, hoyos patrocinados</li>
              <li>Activaciones de marca en puntos clave</li>
              <li>Branding visual antes y durante el evento</li>
            </ul>
          </div>
          
          <div className="service-card">
            <div className="service-icon">
              <img src={icon3} alt="Kits Personalizados" />
            </div>
            <h3>Kits Personalizados</h3>
            <ul>
              <li>Pelotas, tees, toallas, botellas y maletas con logo</li>
              <li>Kits de bienvenida con snacks y regalos premium</li>
            </ul>
          </div>
          
          <div className="service-card">
            <div className="service-icon">
              <img src={icon4} alt="Cobertura Profesional" />
            </div>
            <h3>Cobertura Profesional</h3>
            <ul>
              <li>Foto y video de alta calidad</li>
              <li>Entregables para redes sociales y presentaciones</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services 