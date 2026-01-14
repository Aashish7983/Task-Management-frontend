import { useNavigate } from "react-router-dom";
import api from "../interceptor/api";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      // optional: backend logout API call
      await api.post("/api/user/logout");

      localStorage.removeItem("token");
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <nav style={styles.nav}>
      <h3 style={styles.logo} onClick={() => navigate("/todos/list")}>
        TodoApp
      </h3>

      <div style={styles.actions}>
        <button style={styles.homeBtn} onClick={() => navigate("/todos/list")}>
          Home
        </button>

        <button style={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;


const styles = {
  navbar: {
    height: "60px",
    backgroundColor: "#1e293b",
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 20px",
  },
  logo: {
    cursor: "pointer",
  },
  actions: {
    display: "flex",
    gap: "12px",
  },
  homeBtn: {
    padding: "6px 14px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#38bdf8",
    color: "#000",
    borderRadius: "4px",
  },
  logoutBtn: {
    padding: "6px 14px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#ef4444",
    color: "#fff",
    borderRadius: "4px",
  },
};
