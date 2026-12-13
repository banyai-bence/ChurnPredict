import { useNavigate } from "react-router-dom";
import { getUser, clearSession } from "./api";

function Home() {
  const navigate = useNavigate();
  const user = getUser();

  function handleLogout() {
    clearSession();
    navigate("/", { replace: true });
  }

  return (
    <div className="home">
      <h1>Üdv, {user?.email}!</h1>

      <button type="button" className="submit-button" onClick={handleLogout}>
        Kijelentkezés
      </button>
    </div>
  );
}

export default Home;