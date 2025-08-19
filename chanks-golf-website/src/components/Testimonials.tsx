const Testimonials = () => {
  return (
    <section id="testimonios" className="testimonials">
      <div className="testimonials-container">
        <div className="section-header">
          <h2>💬 TESTIMONIOS</h2>
          <p>Lo que dicen nuestros clientes</p>
        </div>
        
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-content">
              <p className="testimonial-text">
                "Chanks Golf nos ayudó a conectar con nuestros clientes de forma original y memorable. 
                Todo estuvo impecable."
              </p>
              <div className="testimonial-author">
                <h4>Carlos M.</h4>
                <p>Director Comercial</p>
              </div>
            </div>
          </div>
          
          <div className="testimonial-card">
            <div className="testimonial-content">
              <p className="testimonial-text">
                "La ejecución fue de primer nivel. El branding, los regalos y la atención personalizada 
                marcaron la diferencia."
              </p>
              <div className="testimonial-author">
                <h4>Ana S.</h4>
                <p>Marketing Manager</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials 