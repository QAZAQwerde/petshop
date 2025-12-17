import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, changeQty, total } = useCart();
  const navigate = useNavigate(); 

  if (cart.length === 0) {
    return (
      <main className="cart">
        <h1>Корзина пуста</h1>
        <p>Когда вы найдёте своего друга — он появится здесь ❤️</p>
      </main>
    );
  }

  return (
    <main className="cart">
      <h1>Ваша корзина</h1>

      <div className="cart-list">
        {cart.map((item) => {
          const isPet = item.type === "dog" || item.type === "cat";

          return (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} />

              <div className="cart-info">
                <h3>{item.title}</h3>
                <p className="cart-desc">{item.description}</p>

                {isPet ? (
                  <span className="cart-tag">Питомец</span>
                ) : (
                  <div className="cart-qty">
                    <button onClick={() => changeQty(item.id, -1)}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => changeQty(item.id, 1)}>+</button>
                  </div>
                )}
              </div>

              <div className="cart-right">
                <span className="cart-price">
                  {(item.price * item.qty).toLocaleString()} ₸
                </span>
                <button
                  className="remove"
                  onClick={() => removeFromCart(item.id)}
                >
                  ✕
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="cart-summary">
        <div>
          <strong>Итого:</strong>{" "}
          {total.toLocaleString()} ₸
        </div>

        <button
          className="checkout-btn"
          onClick={() => navigate("/checkout")}
        >
          Оформить заявку
        </button>
      </div>
    </main>
  );
}
