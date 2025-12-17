const API = "http://localhost:4000/api";

/* ===== PRODUCTS ===== */
export const getProducts = async () => {
  const res = await fetch(`${API}/products`);
  if (!res.ok) throw new Error("Products error");
  return res.json();
};

/* ===== AUTH ===== */
export const register = async (data) => {
  const res = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message);
  }

  return res.json();
};

export const login = async (data) => {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message);
  }

  return res.json();
};

/* ===== ORDERS ===== */
export const createOrder = async (order) => {
  const res = await fetch(`${API}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order),
  });

  if (!res.ok) throw new Error("Order error");
  return res.json();
};

export const getOrders = async (phone) => {
  const res = await fetch(`${API}/orders/${phone}`);
  if (!res.ok) throw new Error("Orders error");
  return res.json();
};
