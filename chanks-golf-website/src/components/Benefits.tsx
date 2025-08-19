import picture3 from '../assets/picture-3.jpg'

const Benefits = () => {
  return (
    <section id="beneficios" className="benefits">
      <div className="benefits-container">
        <div className="benefits-content">
          <div className="benefits-text">
            <h3>Más que un torneo, una herramienta estratégica</h3>
            <p>Lo que tu empresa obtiene:</p>
            <ul>
              <li>Fortalecimiento de relaciones con clientes clave</li>
              <li>Fidelización de colaboradores y aliados</li>
              <li>Mayor posicionamiento de marca en entornos exclusivos</li>
              <li>Contenido valioso para marketing y redes</li>
              <li>Ejecución profesional sin preocupaciones</li>
            </ul>
          </div>
          
          <div className="benefits-image">
            <img src={picture3} alt="Beneficios empresariales" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Benefits 