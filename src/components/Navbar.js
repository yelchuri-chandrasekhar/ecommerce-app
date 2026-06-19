import React from 'react';
import { useSelector } from 'react-redux';

function Navbar({ onCartClick }) {
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <span className="navbar-brand fw-bold fs-4">🛒 ShopEasy</span>
      <button
        className="btn btn-outline-light position-relative"
        onClick={onCartClick}
      >
        🛒 Cart
        {totalQuantity > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {totalQuantity}
          </span>
        )}
      </button>
    </nav>
  );
}

export default Navbar;