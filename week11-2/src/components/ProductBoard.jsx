import { useState } from 'react'
import ProductCard from './ProductCard.jsx'

const initialProducts = [
  { id: 'p-1', name: 'Wireless Headphones', price: 89000, rating: 4.7, inStock: true },
  { id: 'p-2', name: 'Mechanical Keyboard', price: 129000, rating: 4.4, inStock: true },
  { id: 'p-3', name: 'Desk Lamp', price: 42000, rating: 4.1, inStock: true },
  { id: 'p-4', name: 'USB-C Hub', price: 55000, rating: 3.8, inStock: true },
  { id: 'p-5', name: 'Portable Monitor', price: 218000, rating: 4.9, inStock: false },
  { id: 'p-6', name: 'Laptop Stand', price: 37000, rating: 3.5, inStock: false },
]

const filters = [
  { id: 'all', label: 'All' },
  { id: 'in-stock', label: 'In Stock' },
  { id: 'out-of-stock', label: 'Out of Stock' },
]

function ProductBoard() {
  const [products, setProducts] = useState(initialProducts)
  const [activeFilter, setActiveFilter] = useState('all')

  const inStockCount = products.filter((product) => product.inStock).length
  const outOfStockCount = products.length - inStockCount
  const counts = {
    all: products.length,
    'in-stock': inStockCount,
    'out-of-stock': outOfStockCount,
  }
  const visibleProducts = products.filter((product) => {
    if (activeFilter === 'in-stock') return product.inStock
    if (activeFilter === 'out-of-stock') return !product.inStock
    return true
  })

  function toggleStock(productId) {
    setProducts((current) =>
      current.map((product) =>
        product.id === productId
          ? { ...product, inStock: !product.inStock }
          : product,
      ),
    )
  }

  return (
    <section
      className="product-board"
      data-product-total={products.length}
      data-in-stock-count={inStockCount}
      data-out-of-stock-count={outOfStockCount}
    >
      <div className="filter-row" aria-label="Filter products">
        {filters.map((filter) => (
          <button
            className={`filter-button${activeFilter === filter.id ? ' is-selected' : ''}`}
            type="button"
            key={filter.id}
            data-product-filter={filter.id}
            data-filter-count={counts[filter.id]}
            aria-pressed={activeFilter === filter.id}
            onClick={() => setActiveFilter(filter.id)}
          >
            {filter.label} <span>{counts[filter.id]}</span>
          </button>
        ))}
      </div>

      <div
        className="product-grid"
        data-visible-count={visibleProducts.length}
        data-active-filter={activeFilter}
      >
        {visibleProducts.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            rating={product.rating}
            inStock={product.inStock}
            onToggleStock={() => toggleStock(product.id)}
          />
        ))}
      </div>
    </section>
  )
}

export default ProductBoard
