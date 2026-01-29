const Cart = ({ cart, setCart }) => {

  const increase = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const decrease = (id) => {
    setCart(cart.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ));
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const discount = total * 0.1;
  const finalPrice = total - discount;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Cart</h2>

      {cart.map(item => (
        <div className="cart-item" key={item.id}>
          <div>
            <h4>{item.title}</h4>
            <p>${item.price} × {item.quantity}</p>
            <p>Total: ${item.price * item.quantity}</p>
          </div>

          <div>
            <button onClick={() => increase(item.id)}>+</button>
            <button onClick={() => decrease(item.id)}>-</button>
            <br />
            <button
              className="remove"
              onClick={() => removeItem(item.id)}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <hr />
      <p>Total Price: ${total.toFixed(2)}</p>
      <p>Discount (10%): -${discount.toFixed(2)}</p>
      <h3>Final Price: ${finalPrice.toFixed(2)}</h3>
    </div>
  );
};

export default Cart;
