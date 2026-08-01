import heroImg from '../assets/hero-campo.png'
import './HeroSection.css'

function HeroSection({ title, subtitle, ctaText, stats }) {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1 className="hero__title">{title}</h1>
        <p className="hero__subtitle">{subtitle}</p>
        <button type="button" className="hero__cta">
          {ctaText}
        </button>

        <div className="hero__stats">
          {stats.map((stat) => (
            <div key={stat.id} className="hero__stat">
              <span className="hero__stat-number">{stat.value}</span>
              <span className="hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero__image-wrapper">
        <img
          src={heroImg}
          alt="Ilustración de campo agrícola con canasta de productos frescos"
          className="hero__image"
        />
      </div>
    </section>
  )
}

export default HeroSection
