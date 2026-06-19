import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="col-md-3 col-sm-6 mb-4">
      <div className="card h-100 shadow-sm product-card">
        <img
          src={product.image}
          alt={product.title}
          className="card-img-top product-image p-3"
        />
        <div className="card-body d-flex flex-column">
          <h6 className="card-title product-title">{product.title}</h6>
          <p className="text-muted small">{product.category}</p>
          <p className="fw-bold text-success mt-auto">
            ${product.price.toFixed(2)}
          </p>
          <button
            className={`btn btn-sm ${added ? 'btn-success' : 'btn-primary'}`}
            onClick={handleAddToCart}
          >
            {added ? '✅ Added to Cart!' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;