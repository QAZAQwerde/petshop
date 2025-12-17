import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { cart } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="header">
      <Link to="/" className="logo">🐾 PetShop</Link>

      <nav className="nav">
        <Link to="/catalog">Каталог</Link>
        <Link to="/cart">Корзина ({cart.length})</Link>

        {!user ? (
          <>
            <Link to="/login">Войти</Link>
            <Link to="/register">Регистрация</Link>
          </>
        ) : (
          <>
            <Link to="/account">Аккаунт</Link>
            <button
              onClick={() => {
                logout();
                navigate("/");
              }}
              style={{
                background: "none",
                border: "none",
                color: "white",
                cursor: "pointer",
                marginLeft: 24
              }}
            >
              Выйти
            </button>
          </>
        )}
      </nav>
    </header>
  );
}
