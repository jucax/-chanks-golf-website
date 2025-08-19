const Contact = () => {
  return (
    <section id="contacto" className="contact">
      <div className="contact-container">
        <div className="section-header">
          <h2>📢 CONTACTO</h2>
          <p>Agenda tu evento hoy mismo</p>
        </div>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📧</span>
              <div>
                <h4>Email</h4>
                <a href="mailto:scTorneoAmateur@gmail.com">scTorneoAmateur@gmail.com</a>
              </div>
            </div>
            
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <div>
                <h4>WhatsApp Directo</h4>
                <a href="https://wa.me/your-number" target="_blank" rel="noopener noreferrer">
                  Enviar mensaje
                </a>
              </div>
            </div>
            
            <div className="contact-item">
              <span className="contact-icon">📲</span>
              <div>
                <h4>Instagram</h4>
                <a href="https://instagram.com/chanksgolf" target="_blank" rel="noopener noreferrer">
                  @chanksgolf
                </a>
              </div>
            </div>
          </div>
          
          <div className="contact-form">
            <h3>Envíanos un mensaje</h3>
            <form>
              <div className="form-group">
                <input type="text" placeholder="Nombre completo" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Email" required />
              </div>
              <div className="form-group">
                <input type="tel" placeholder="Teléfono" />
              </div>
              <div className="form-group">
                <textarea placeholder="Cuéntanos sobre tu evento" rows={4} required></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Enviar mensaje</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact 