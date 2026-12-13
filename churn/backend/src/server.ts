import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { User } from "./user";

dotenv.config();

const app = express();
app.use(cors()); // Fr kérések engedélyezése
app.use(express.json());

// POST /users -> Regisztráció (201 Created | 400 Bad Request)
app.post("/users", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password || password.length < 4) {
    res.status(400).json({ detail: "Adj meg egy email címet és legalább 4 karakteres jelszót." });
    return;
  }

  const user = new User();
  const ok = await user.register(email.trim(), User.hashPassword(password));
  if (!ok) {
    res.status(400).json({ detail: "Ez az email cím már regisztrálva van." });
    return;
  }

  res.status(201).json({ id: user.Id, email: user.Email });
});

// POST /sessions -> Bejelentkezés (200 OK | 401 Unauthorized)
app.post("/sessions", async (req, res) => {
  const { email, password } = req.body;
  const user = new User();
  const token = await user.authenticate(email?.trim() || "", password || "");

  if (!token) {
    res.status(401).json({ detail: "Hibás email cím vagy jelszó." });
    return;
  }

  res.status(200).json({
    token,
    user: { id: user.Id, email: user.Email },
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Backend REST API fut: http://localhost:${PORT}`);
});

