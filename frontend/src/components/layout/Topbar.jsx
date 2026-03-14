import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";

const Topbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="topbar">
      <div>
        <h2>Welcome back, {user?.name || "Builder"}</h2>
        <p>Plan smart. Execute fast.</p>
      </div>

      <div className="topbar-actions">
        <button className="ghost-btn" onClick={toggleTheme} type="button">
          {theme === "light" ? "Dark" : "Light"} Mode
        </button>
        <button className="danger-btn" onClick={logout} type="button">
          Logout
        </button>
      </div>
    </header>
  );
};

export default Topbar;
