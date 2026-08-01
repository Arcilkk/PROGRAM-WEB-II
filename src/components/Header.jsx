import logo from '../assets/logo.svg'
import './Header.css'

function Header({ appName, navLinks }) {
  return (
    <header className="header">
      <div className="header__brand">
        <img src={logo} alt={`Logo de ${appName}`} className="header__logo" />
        <span className="header__title">{appName}</span>
      </div>

      <nav className="header__nav">
        <ul className="header__nav-list">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={link.href} className="header__nav-link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
