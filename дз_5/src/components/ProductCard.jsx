import React from 'react'

const ProductCard = ({ product }) => {
  const { title, brand, image, category, price, oldPrice, des } = product

  const oldPriceNum = oldPrice ? parseFloat(oldPrice) : null
  const currentPriceNum = parseFloat(price)
  let priceDiff = null
  if (oldPriceNum && !isNaN(oldPriceNum) && !isNaN(currentPriceNum)) {
    priceDiff = (oldPriceNum - currentPriceNum).toFixed(2)
  }

  return (
    <div className="card">
      <img className="card-img" src={image} alt={title} loading="lazy" />
      <div className="card-content">
        <div className="card-title">{title}</div>
        <div className="card-brand">{brand}</div>
        <span className="card-category">{category}</span>
        <div className="price-row">
          <span className="current-price">${currentPriceNum.toFixed(2)}</span>
          {oldPriceNum && (
            <span className="old-price">${oldPriceNum.toFixed(2)}</span>
          )}
          {priceDiff && priceDiff > 0 && (
            <span className="price-diff">▼ ${priceDiff} less</span>
          )}
          {priceDiff && priceDiff < 0 && (
            <span className="price-diff">▲ ${Math.abs(priceDiff)} more</span>
          )}
        </div>
        <div className="description">{des}</div>
      </div>
    </div>
  )
}

export default ProductCard