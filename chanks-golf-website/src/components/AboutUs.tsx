import picture10 from '../assets/picture-10.jpg'

const AboutUs = () => {
  return (
    <section id="nosotros" className="about-us">
      <div className="about-us-container">
        <div className="about-us-content">
          <div className="about-us-text">
            <h2>👥 NOSOTROS</h2>
            <p>Paso a paso, desde los 15 años</p>
            <p>Chanks Golf nació como un sueño de joven emprendedor apasionado por el golf. Hoy, tras más de cinco años organizando torneos, hemos trabajado con marcas líderes y creado experiencias que impactan.</p>
            <p>Sabemos que cada detalle cuenta y por eso nos comprometemos con la excelencia.</p>
          </div>
          
          <div className="about-us-image">
            <img src={picture10} alt="Historia de Chanks Golf" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs 