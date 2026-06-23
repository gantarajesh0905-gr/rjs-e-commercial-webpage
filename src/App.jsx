import { useState } from "react";
import "./App.css";

function App() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
    },
    {
      id: 2,
      name: "Smart Phone",
      price: 20000,
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    },
    {
      id: 3,
      name: "Headphones",
      price: 3000,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    },
    {
      id: 4,
      name: "Smart Watch",
      price: 5000,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const itemExists = cart.find(
      (item) => item.id === product.id
    );

    if (itemExists) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }
  };

  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(
      cart.filter((item) => item.id !== id)
    );
  };

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <div className="container">

      <nav className="navbar">
        <h2>RJS Store</h2>

        <ul>
          <li>Home</li>
          <li>Products</li>
          <li>Cart</li>
          <li>Contact</li>
        </ul>
      </nav>

      <div className="hero">
        <h1>RJS Mini E-Commerce Cart</h1>

        <p>
          Discover amazing products at affordable
          prices. Shop easily and manage your cart
          with a smooth shopping experience.
        </p>

        <button>Shop Now</button>
      </div>

      <div className="about">
        <h2>About This Website</h2>

        <p>
          RJS Store is a simple e-commerce website
          developed using React. Users can browse
          products, add them to the cart, update
          quantities, remove products, and view
          the total price instantly.
        </p>
      </div>

      <h2 className="section-title">
        Featured Products
      </h2>

      <div className="product-grid">
        {products.map((product) => (
          <div
            className="card"
            key={product.id}
          >
            <img
              src={product.image}
              alt={product.name}
            />

            <h3>{product.name}</h3>

            <p>₹{product.price}</p>

            <button
              onClick={() =>
                addToCart(product)
              }
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>

      <div className="cart-section">
        <h2>Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>Your Cart Is Empty</p>
        ) : (
          <>
            {cart.map((item) => (
              <div
                className="cart-item"
                key={item.id}
              >
                <div>
                  <h4>{item.name}</h4>
                  <p>₹{item.price}</p>
                </div>

                <div className="quantity">
                  <button
                    onClick={() =>
                      decreaseQuantity(item.id)
                    }
                  >
                    -
                  </button>

                  <span>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      increaseQuantity(item.id)
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  className="remove-btn"
                  onClick={() =>
                    removeItem(item.id)
                  }
                >
                  Remove
                </button>
              </div>
            ))}

            <h2>
              Total Price: ₹{totalPrice}
            </h2>
          </>
        )}
      </div>

      <div className="features">
        <div className="feature-card">
          🚚
          <h3>Fast Delivery</h3>
          <p>
            Quick and safe delivery for
            customers.
          </p>
        </div>

        <div className="feature-card">
          🔒
          <h3>Secure Payment</h3>
          <p>
            Safe shopping experience.
          </p>
        </div>

        <div className="feature-card">
          ⭐
          <h3>Quality Products</h3>
          <p>
            Trusted and high-quality items.
          </p>
        </div>

        <div className="feature-card">
          📞
          <h3>24/7 Support</h3>
          <p>
            Friendly customer support.
          </p>
        </div>
      </div>

<div className="contact">
  <h2>Contact Us</h2>

  <p className="contact-text">
    Have questions or need assistance? Feel free to contact us.
  </p>

  <div className="contact-info">
    <p>📍 Chennai, Tamil Nadu, India</p>
    <p>📞 +91 98765 43210</p>
    <p>📧 rjsstore@gmail.com</p>
  </div>

  <form className="contact-form">
    <input type="text" placeholder="Your Name" />

    <input type="email" placeholder="Your Email" />

    <textarea
      rows="5"
      placeholder="Your Message"
    ></textarea>

    <button type="submit">
      Send Message
    </button>
  </form>
</div>

      <footer className="footer">
        <h3>RJS Mini E-Commerce Cart</h3>

        <p>
          Built Using React JS
        </p>

        <p>
          © 2026 RJS Store. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;