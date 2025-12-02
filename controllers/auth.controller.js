import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { validateUser } from "../services/auth.service.js";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

export function loginController(req, res) {
  const { username, password } = req.body;

  if (!username || !password)
    return res.status(400).json({ error: "Faltan credenciales" });

  const user = validateUser(username, password);

  if (!user) return res.status(401).json({ error: "Credenciales inválidas" });

  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: "2h" });

  res.json({ token, tipo: "Bearer" });
}