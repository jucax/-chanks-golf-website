import picture4 from '../assets/picture-4.jpg'
import picture5 from '../assets/picture-5.jpg'
import picture6 from '../assets/picture-6.jpg'
import picture7 from '../assets/picture-7.jpg'
import picture8 from '../assets/picture-8.jpg'
import picture9 from '../assets/picture-9.jpg'

const Gallery = () => {
  return (
    <section id="galeria" className="gallery">
      <div className="gallery-container">
        <div className="section-header">
          <h2>📸 GALERÍA</h2>
          <p>Así se viven nuestros eventos</p>
        </div>
        
        <div className="gallery-description">
          <p>Aquí puedes incluir carruseles de fotos, galerías por torneo o testimonios visuales.</p>
        </div>
        
        <div className="gallery-highlights">
          <div className="highlight">
            <h4>🏆 Torneos Realizados</h4>
            <ul>
              <li>Paraíso Country Club</li>
              <li>Club de Golf Chapultepec</li>
              <li>Otros campos exclusivos</li>
            </ul>
          </div>
          
          <div className="highlight">
            <h4>🎯 Activaciones de Marcas</h4>
            <ul>
              <li>BMW, TaylorMade, CF Moto</li>
              <li>Personalización de pelotas Titleist</li>
              <li>Carritos con logo, estaciones interactivas</li>
            </ul>
          </div>
        </div>
        
        <div className="gallery-grid">
          <div className="gallery-item">
            <img src={picture4} alt="Evento de golf 1" />
          </div>
          
          <div className="gallery-item">
            <img src={picture5} alt="Evento de golf 2" />
          </div>
          
          <div className="gallery-item">
            <img src={picture6} alt="Evento de golf 3" />
          </div>
          
          <div className="gallery-item">
            <img src={picture7} alt="Evento de golf 4" />
          </div>
          
          <div className="gallery-item">
            <img src={picture8} alt="Evento de golf 5" />
          </div>
          
          <div className="gallery-item">
            <img src={picture9} alt="Evento de golf 6" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Gallery 