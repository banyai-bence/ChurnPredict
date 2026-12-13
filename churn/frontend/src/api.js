const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const TOKEN_KEY = "token";
const USER_KEY = "user";

// Session tárolás

export function saveSession(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}


// API hívások
async function request(path, body) {
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("A szerver nem érhető el. Fut a backend?");
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    // A backend hibáit a { detail: "..." } mezőben küldi
    throw new Error(data.detail || "Ismeretlen hiba történt.");
  }

  return data;
}

// POST /users -> 201 { id, email } | 400 { detail }
export function registerUser(email, password) {
  return request("/users", { email, password });
}

// POST /sessions -> 200 { token, user: { id, email } } | 401 { detail }
export function loginUser(email, password) {
  return request("/sessions", { email, password });
}


