import { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import "./App.css";
import Home from "./Home";
import { registerUser, loginUser, saveSession, getToken } from "./api";

// Login

function Login() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function changeMode(newMode) {
    setMode(newMode);
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const cleanEmail = email.trim();

      // Regisztráció után a backend nem ad tokent, ezért utána belépünk
      if (mode === "register") {
        await registerUser(cleanEmail, password);
      }

      const data = await loginUser(cleanEmail, password);
      saveSession(data.token, data.user);
      navigate("/home");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <h1>
        {mode === "login" ? "Bejelentkezés" : "Regisztráció"}
      </h1>

      <div className="tabs">
        <button
          type="button"
          onClick={() => changeMode("login")}
          className={mode === "login" ? "active" : ""}
        >
          Bejelentkezés
        </button>

        <button
          type="button"
          onClick={() => changeMode("register")}
          className={mode === "register" ? "active" : ""}
        >
          Regisztráció
        </button>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label htmlFor="email">Email cím</label>
          <input
            id="email"
            type="email"
            placeholder="pelda@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Jelszó</label>
          <input
            id="password"
            type="password"
            placeholder="Jelszavad"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={mode === "register" ? 4 : undefined}
            required
          />
        </div>

        {error && <div className="message error">{error}</div>}

        <button type="submit" className="submit-button" disabled={loading}>
          {loading
            ? "Kérlek várj..."
            : mode === "login"
              ? "Bejelentkezés"
              : "Regisztráció"}
        </button>

      </form>

      <div className="footer">
        {mode === "login"
          ? "Még nincs fiókod?"
          : "Már van fiókod?"}

        <button
          type="button"
          onClick={() =>
            changeMode(mode === "login" ? "register" : "login")
          }
        >
          {mode === "login" ? "Regisztráció" : "Bejelentkezés"}
        </button>
      </div>
    </>
  );
}

// Csak bejelentkezve érhető el
function PrivateRoute({ children }) {
  return getToken() ? children : <Navigate to="/" replace />;
}

// Bejelentkezve a login oldal helyett a /home jelenik meg
function PublicRoute({ children }) {
  return getToken() ? <Navigate to="/home" replace /> : children;
}

// App Routes

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

      <Route
        path="/home"
        element={
          <PrivateRoute>
            <Home />
          </PrivateRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;

