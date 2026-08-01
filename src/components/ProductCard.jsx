import './ProductCard.css'

function ProductCard({ emoji, name, farmer, price, location }) {
  return (
    <article className="card">
      <div className="card__icon" aria-hidden="true">
        {emoji}
      </div>
      <h3 className="card__name">{name}</h3>
      <p className="card__farmer">Productor: {farmer}</p>
      <p className="card__location">{location}</p>
      <div className="card__footer">
        <span className="card__price">${price} / kg</span>
        <button type="button" className="card__button">
          Contactar
        </button>
      </div>
    </article>
  )
}

export default ProductCard
