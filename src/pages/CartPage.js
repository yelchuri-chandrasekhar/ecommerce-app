import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart } from '../redux/cartSlice';

function CartPage({ onBack }) {
  const { items, totalPrice } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const [ordered, setOrdered] = useState(false);

  const handleCheckout = () => {
    setOrdered(true);
    dispatch(clearCart());
  };

  if (ordered) {
    return (
      <div className="container mt-5 text-center">
        <div className="card shadow p-5">
          <h1>🎉</h1>
          <h3 className="text-success fw-bold">Order Placed Successfully!</h3>
          <p className="text-muted mt-2">
            Thank you for shopping with ShopEasy. Your order is confirmed!
          </p>
          <div className="mt-2 mb-4">
            <span className="badge bg-success p-2 fs-6">
              Estimated Delivery: 3-5 Business Days
            </span>
          </div>
          <button
            className="btn btn-primary mt-2"
            onClick={() => {
              setOrdered(false);
              onBack();
            }}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container mt-5 text-center">
        <h3>🛒 Your cart is empty!</h3>
        <button className="btn btn-primary mt-3" onClick={onBack}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h3 className="mb-4">🛒 Your Cart</h3>
      {items.map((item) => (
        <div key={item.id} className="card mb-3 p-3">
          <div className="row align-items-center">
            <div className="col-2">
              <img
                src={item.image}
                alt={item.title}
                style={{ width: '60px', height: '60px', objectFit: 'contain' }}
              />
            </div>
            <div className="col-6">
              <p className="mb-0 fw-bold small">{item.title}</p>
              <p className="mb-0 text-muted small">Qty: {item.quantity}</p>
            </div>
            <div className="col-2">
              <p className="mb-0 fw-bold text-success">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
            <div className="col-2">
              <button
                className="btn btn-danger btn-sm"
                onClick={() => dispatch(removeFromCart(item))}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ))}
      <div className="card p-3 mt-3">
        <h5 className="text-end">
          Total: <span className="text-success">${totalPrice.toFixed(2)}</span>
        </h5>
        <div className="d-flex justify-content-end gap-2 mt-2">
          <button className="btn btn-outline-secondary" onClick={onBack}>
            Continue Shopping
          </button>
          <button
            className="btn btn-danger"
            onClick={() => dispatch(clearCart())}
          >
            Clear Cart
          </button>
          <button
            className="btn btn-success"
            onClick={handleCheckout}
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartPage;