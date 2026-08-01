import Header from '../components/Header'
import HeroSection from '../components/HeroSection'
import ProductCard from '../components/ProductCard'
import Footer from '../components/Footer'
import './Home.css'

const APP_NAME = 'AgroConecta'

const navLinks = [
  { id: 1, label: 'Inicio', href: '#inicio' },
  { id: 2, label: 'Productos', href: '#productos' },
  { id: 3, label: 'Nosotros', href: '#nosotros' },
  { id: 4, label: 'Contacto', href: '#contacto' },
]

const heroStats = [
  { id: 1, value: '120+', label: 'Productores registrados' },
  { id: 2, value: '35', label: 'Municipios cubiertos' },
  { id: 3, value: '4.8★', label: 'Calificación promedio' },
]

const products = [
  {
    id: 1,
    emoji: '🍅',
    name: 'Tomate chonto',
    farmer: 'Finca La Esperanza',
    price: '3.200',
    location: 'Fusagasugá, Cundinamarca',
  },
  {
    id: 2,
    emoji: '🥑',
    name: 'Aguacate hass',
    farmer: 'Asociación AgroVerde',
    price: '5.500',
    location: 'Sasaima, Cundinamarca',
  },
  {
    id: 3,
    emoji: '🥬',
    name: 'Lechuga crespa',
    farmer: 'Huerta Familiar Rojas',
    price: '2.100',
    location: 'Cajicá, Cundinamarca',
  },
  {
    id: 4,
    emoji: '🌽',
    name: 'Maíz criollo',
    farmer: 'Finca El Progreso',
    price: '2.800',
    location: 'Villa de Leyva, Boyacá',
  },
]

function Home() {
  return (
    <>
      <Header appName={APP_NAME} navLinks={navLinks} />

      <main>
        <HeroSection
          title="Del campo a tu mesa, sin intermediarios"
          subtitle="AgroConecta une directamente a pequeños productores agrícolas con negocios y consumidores finales, garantizando precios justos y productos frescos."
          ctaText="Explorar productos"
          stats={heroStats}
        />

        <section id="productos" className="products">
          <h2 className="products__title">Productos destacados</h2>
          <div className="products__grid">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>
      </main>

      <Footer appName={APP_NAME} />
    </>
  )
}

export default Home
