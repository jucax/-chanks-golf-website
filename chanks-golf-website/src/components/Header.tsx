import { useState } from 'react'
import chanksLogo from '../assets/chanks-golf-logo.jpeg'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <img src={chanksLogo} alt="Chanks Golf Logo" className="logo-image" />
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-list">
            <li><a href="#inicio">INICIO</a></li>
            <li><a href="#servicios">SERVICIOS</a></li>
            <li><a href="#beneficios">BENEFICIOS</a></li>
            <li><a href="#galeria">GALERÍA</a></li>
            <li><a href="#testimonios">TESTIMONIOS</a></li>
            <li><a href="#contacto">CONTACTO</a></li>
            <li><a href="#nosotros">NOSOTROS</a></li>
          </ul>
        </nav>

        <div className="mobile-menu-toggle" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  )
}

export default Header 