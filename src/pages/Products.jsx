import { useEffect, useState } from "react";

const Products = ({ cart, setCart }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const addToCart = (product) => {
    setCart([...cart, { ...product, quantity: 1 }]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const isInCart = (id) => cart.find(item => item.id === id);

  return (
    <div className="products">
      {products.map(product => (
        <div className="card" key={product.id}>
          <img src={product.image} />
          <h3>{product.title}</h3>
          <p>${product.price}</p>

          {isInCart(product.id) ? (
            <button
              className="remove"
              onClick={() => removeFromCart(product.id)}
            >
              Remove from Cart
            </button>
          ) : (
            <button
              className="add"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default Products;
