import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { createOrder } from "../api";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  // защита маршрута
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const hasPets = cart.some(
    (item) =>
      item.category === "dog" ||
      item.category === "cat"
  );

  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    message: "",
  });

  // подставляем данные пользователя
  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        name: user.name || "",
        phone: user.phone || "",
        city: user.city || "",
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.phone || !form.city) {
      alert("Заполните обязательные поля");
      return;
    }

    const order = {
      id: Date.now(),
      user: user.phone,
      items: cart,
      total,
      message: form.message,
      status: "Новая",
      createdAt: new Date().toLocaleString(),
    };

    try {
      await createOrder(order);
      clearCart();
      navigate("/account");
    } catch {
      alert("Ошибка оформления заявки");
    }
  };

  return (
    <main className="checkout">
      <h1>
        {hasPets
          ? "Заявка на знакомство с питомцем"
          : "Оформление заказа"}
      </h1>

      <p className="checkout-subtitle">
        Проверьте данные — мы используем информацию из вашего аккаунта.
      </p>

      <form
        className="checkout-form"
        onSubmit={handleSubmit}
      >
        <div className="form-group">
          <label>Имя *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Телефон *</label>
          <input
            name="phone"
            value={form.phone}
            disabled
          />
        </div>

        <div className="form-group">
          <label>Город *</label>
          <input
            name="city"
            value={form.city}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Комментарий</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
          />
        </div>

        <div className="checkout-summary">
          <span>
            Итого:{" "}
            <strong>
              {total.toLocaleString()} ₸
            </strong>
          </span>

          <button
            className="btn primary"
            type="submit"
          >
            Отправить заявку
          </button>
        </div>
      </form>
    </main>
  );
}
