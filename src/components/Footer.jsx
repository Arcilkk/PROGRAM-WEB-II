import './Footer.css'

function Footer({ appName }) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <p className="footer__text">
        © {currentYear} {appName}. Proyecto Integrador — Módulo 1: Fundamentos de SPA y React con Vite.
      </p>
    </footer>
  )
}

export default Footer
