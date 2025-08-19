const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>CHANKS GOLF</h3>
            <p>Experiencias de golf hechas a tu medida</p>
            <div className="social-links">
              <a href="#" className="social-link">📘</a>
              <a href="#" className="social-link">📷</a>
              <a href="#" className="social-link">💬</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Menú</h4>
            <ul>
              <li><a href="#inicio">Inicio</a></li>
              <li><a href="#servicios">Servicios</a></li>
              <li><a href="#beneficios">Beneficios</a></li>
              <li><a href="#galeria">Galería</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contacto</h4>
            <p>📧 scTorneoAmateur@gmail.com</p>
            <p>📞 WhatsApp Directo</p>
            <p>📲 Instagram: @chanksgolf</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Chanks Golf. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer 