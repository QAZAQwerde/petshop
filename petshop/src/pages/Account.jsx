import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getOrders } from "../api";

export default function Account() {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // загрузка заявок через API
  useEffect(() => {
    if (!user) return;

    let mounted = true;

    getOrders(user.phone)
      .then((data) => {
        if (mounted) {
          setOrders(data);
        }
      })
      .finally(() => {
        if (mounted) {
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, [user]);

  if (!user) {
    return (
      <main className="account">
        <p>Необходимо войти в аккаунт</p>
      </main>
    );
  }

  return (
    <main className="account">
      <h1>Личный кабинет</h1>

      {/* ПРОФИЛЬ */}
      <section className="account-section">
        <h2>Мой профиль</h2>

        <p>
          <strong>Имя:</strong> {user.name}
        </p>
        <p>
          <strong>Телефон:</strong> {user.phone}
        </p>
        <p>
          <strong>Город:</strong> {user.city}
        </p>

        <button
          className="btn danger"
          onClick={logout}
        >
          Выйти из аккаунта
        </button>
      </section>

      {/* ЗАЯВКИ */}
      <section className="account-section">
        <h2>История заявок</h2>

        {loading && <p>Загрузка...</p>}

        {!loading && orders.length === 0 && (
          <p>Заявок пока нет</p>
        )}

        {!loading &&
          orders.map((o) => (
            <div key={o.id} className="order-card">
              <p>
                <strong>Дата:</strong> {o.createdAt}
              </p>

              <p>
                <strong>Статус:</strong>{" "}
                <span className="order-status">
                  {o.status}
                </span>
              </p>

              <ul>
                {o.items.map((i) => (
                  <li key={i.id}>
                    {i.title} × {i.qty}
                  </li>
                ))}
              </ul>

              <p className="order-total">
                Итого:{" "}
                {o.total.toLocaleString()} ₸
              </p>
            </div>
          ))}
      </section>
    </main>
  );
}
