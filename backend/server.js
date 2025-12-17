import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";

const app = express();

app.use(cors());
app.use(express.json());

// ✅ STATIC ДОЛЖЕН БЫТЬ ПОСЛЕ app
app.use(
  "/images",
  express.static(path.join(process.cwd(), "public/images"))
);

// ===== helpers =====
const read = (file) =>
  JSON.parse(fs.readFileSync(`./data/${file}`, "utf-8"));

const write = (file, data) =>
  fs.writeFileSync(`./data/${file}`, JSON.stringify(data, null, 2));

// ===== PRODUCTS =====
app.get("/api/products", (req, res) => {
  res.json(read("products.json"));
});

// ===== AUTH =====
app.post("/api/auth/register", (req, res) => {
  const users = read("users.json");
  const { name, phone, city, password } = req.body;

  if (!name || !phone || !password) {
    return res.status(400).json({ message: "Заполните все поля" });
  }

  const exists = users.find((u) => u.phone === phone);
  if (exists) {
    return res.status(409).json({ message: "Пользователь уже существует" });
  }

  const user = { id: Date.now(), name, phone, city, password };
  users.push(user);
  write("users.json", users);

  const { password: _, ...safeUser } = user;
  res.json(safeUser);
});

app.post("/api/auth/login", (req, res) => {
  const users = read("users.json");
  const { phone, password } = req.body;

  const user = users.find(
    (u) => u.phone === phone && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Неверные данные" });
  }

  const { password: _, ...safeUser } = user;
  res.json(safeUser);
});

// ===== ORDERS =====
app.post("/api/orders", (req, res) => {
  const orders = read("orders.json");
  orders.push(req.body);
  write("orders.json", orders);
  res.json({ success: true });
});

app.get("/api/orders/:phone", (req, res) => {
  const orders = read("orders.json");
  res.json(orders.filter((o) => o.user === req.params.phone));
});

app.listen(4000, () => {
  console.log("API running on http://localhost:4000");
});
