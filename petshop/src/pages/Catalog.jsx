import { useEffect, useState } from "react";
import { getProducts } from "../api";
import ProductCard from "../components/ProductCard";

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // загрузка товаров из API
  useEffect(() => {
    let mounted = true;

    getProducts()
      .then((data) => {
        if (mounted) {
          setProducts(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (mounted) {
          setError("Не удалось загрузить каталог");
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  const filteredProducts =
    filter === "all"
      ? products
      : products.filter((p) => p.category === filter);

  return (
    <main className="catalog catalog-bg">
      <header className="catalog-header">
        <h1>Найдите друга или позаботьтесь о нём</h1>
        <p className="catalog-subtitle">
          Питомцы — это не просто животные.  
          Это друзья, которые делают дом теплее и жизнь счастливее.
        </p>
      </header>

      {/* FILTERS */}
      <div className="catalog-filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          Все
        </button>
        <button
          className={filter === "dog" ? "active" : ""}
          onClick={() => setFilter("dog")}
        >
          🐶 Собаки
        </button>
        <button
          className={filter === "cat" ? "active" : ""}
          onClick={() => setFilter("cat")}
        >
          🐱 Кошки
        </button>
        <button
          className={filter === "food" ? "active" : ""}
          onClick={() => setFilter("food")}
        >
          🍖 Корм
        </button>
      </div>

      {/* CONTENT */}
      {loading && <p>Загрузка каталога...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && filteredProducts.length === 0 && (
        <p>По выбранной категории пока нет товаров</p>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <div className="catalog-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      )}
    </main>
  );
}
