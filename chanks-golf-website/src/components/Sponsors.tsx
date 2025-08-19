import bmwLogo from '../assets/sponsors/bmw.svg.png'
import taylormadeLogo from '../assets/sponsors/TaylorMade.svg.png'
import cfMotoLogo from '../assets/sponsors/cf-moyo.png'
import grupoSalinasLogo from '../assets/sponsors/grupo-salinas.png'

const Sponsors = () => {
  return (
    <section className="sponsors">
      <div className="sponsors-container">
        <div className="section-header">
          <h2>🌟 PATROCINADORES</h2>
          <p>Gracias por confiar en nosotros</p>
        </div>
        
        <div className="sponsors-grid">
          <div className="sponsor-item">
            <img src={bmwLogo} alt="BMW" className="sponsor-logo" />
            <h4>BMW</h4>
          </div>
          
          <div className="sponsor-item">
            <img src={taylormadeLogo} alt="TaylorMade" className="sponsor-logo" />
            <h4>TaylorMade</h4>
          </div>
          
          <div className="sponsor-item">
            <img src={cfMotoLogo} alt="CF Moto" className="sponsor-logo" />
            <h4>CF Moto</h4>
          </div>
          
          <div className="sponsor-item">
            <img src={grupoSalinasLogo} alt="Grupo Salinas" className="sponsor-logo" />
            <h4>Grupo Salinas</h4>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Sponsors 