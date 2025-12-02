import dotenv from "dotenv";
dotenv.config();

const ADMIN_USER = process.env.ADMIN_USER;
const ADMIN_PASS = process.env.ADMIN_PASS;

export function validateUser(username, password) {
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    return { username };
  }
  return null;
}