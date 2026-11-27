function ProductCard({ name, price, rating, inStock, onToggleStock }) {
  const roundedRating = Math.round(rating)

  return (
    <article
      className={`product-card${inStock ? '' : ' is-sold-out'}`}
      data-product-card
      data-in-stock={inStock}
      data-rating={rating}
    >
      <div className="product-card-top">
        <span className={`stock-badge${inStock ? ' is-in-stock' : ' is-out-of-stock'}`}>
          {inStock ? 'In Stock' : 'Out of Stock'}
        </span>
      </div>

      <h4>{name}</h4>
      <p className="product-price">
        {price.toLocaleString('ko-KR')}원
      </p>

      <div className="product-rating">
        <span
          className="product-stars"
          role="img"
          aria-label={`${rating.toFixed(1)} out of 5 stars`}
        >
          {Array.from({ length: 5 }, (_, index) => (
            <span
              className={index < roundedRating ? 'star-filled' : 'star-empty'}
              key={index}
              aria-hidden="true"
            >
              ★
            </span>
          ))}
        </span>
        <span className="rating-number">{rating.toFixed(1)}</span>
      </div>

      <button className="primary-button stock-toggle" type="button" onClick={onToggleStock}>
        Toggle Stock Status
      </button>
    </article>
  )
}

export default ProductCard
