import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const API_HOST = "http://localhost:4000";

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const isPet =
    product.category === "dog" || product.category === "cat";

  const handleAction = () => {
    if (isPet) {
      navigate(`/pet/${product.id}`);
    } else {
      addToCart(product);
    }
  };

  return (
    <div className="catalog-card">
      <img
        src={`${API_HOST}${product.image}`}
        alt={product.title}
      />

      <div className="card-content">
        {/* NAME */}
        <h3>{product.title}</h3>

        {/* BREED */}
        {product.breed && (
          <p className="card-breed">{product.breed}</p>
        )}

        {/* DESCRIPTION */}
        <p className="card-desc">
          {isPet
            ? product.character
            : product.description}
        </p>

        {/* BOTTOM */}
        <div className="card-bottom">
          <span className="price">
            {product.price.toLocaleString()} ₸
          </span>

          <button
            className="btn primary"
            onClick={handleAction}
          >
            {isPet ? "Познакомиться" : "В корзину"}
          </button>
        </div>
      </div>
    </div>
  );
}
