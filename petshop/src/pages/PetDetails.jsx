import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProducts } from "../api";
import { useCart } from "../context/CartContext";

const API_HOST = "http://localhost:4000";

export default function PetDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts()
      .then((data) => {
        const found = data.find(
          (p) => p.id === Number(id)
        );
        setPet(found);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <main className="pet-details">
        Загрузка...
      </main>
    );
  }

  if (!pet) {
    return (
      <main className="pet-details">
        Питомец не найден
      </main>
    );
  }

  return (
    <main className="pet-details">
      <div className="pet-details-grid">
        {/* IMAGE */}
        <img
          src={`${API_HOST}${pet.image}`}
          alt={pet.title}
        />

        {/* INFO */}
        <div className="pet-info">
          <h1>{pet.title}</h1>

          {pet.breed && (
            <p className="card-breed">{pet.breed}</p>
          )}

          <p className="pet-main-desc">
            {pet.character}
          </p>

          <ul className="pet-params">
            {pet.age && (
              <li>
                <strong>Возраст:</strong> {pet.age}
              </li>
            )}
            {pet.height && (
              <li>
                <strong>Рост:</strong> {pet.height}
              </li>
            )}
            {pet.likes && (
              <li>
                <strong>Любит:</strong> {pet.likes}
              </li>
            )}
          </ul>

          <div className="pet-actions">
            <span className="price">
              {pet.price.toLocaleString()} ₸
            </span>

            <button
              className="btn primary"
              onClick={() => {
                addToCart(pet);
                navigate("/cart");
              }}
            >
              Оставить заявку
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
