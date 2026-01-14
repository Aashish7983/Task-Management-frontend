import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../interceptor/api";
import Navbar from "./Navbar";

const TaskList = () => {
  const [task, setTask] = useState([]);

  const handleDelete = async (id) => {
    try {
      await api.post(`/api/todos/deleteTodo/${id}`);
      setTask((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error("Delete error:", error.message);
    }
  };

  // Fetch tasks
  useEffect(() => {
    const fetchTask = async () => {
      try {
        const { data } = await api.get("/api/todos");
        setTask(data.data);
      } catch (error) {
        console.error(error.message);
      }
    };

    fetchTask();
  }, []);

  return (
    <>
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.heading}>My Tasks</h2>

          <Link to="/todos/create" style={styles.createBtn}>
            + Create Task
          </Link>
        </div>

        {task.length === 0 ? (
          <p style={styles.empty}>No tasks available</p>
        ) : (
          <div style={styles.list}>
            {task.map((item) => (
              <div key={item.id} style={styles.card}>
                <h3 style={styles.title}>{item.title}</h3>
                <p style={styles.description}>{item.description}</p>

                <div style={styles.actions}>
                  <Link to={`/todos/update/${item.id}`} style={styles.editBtn}>
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(item.id)}
                    style={styles.deleteBtn}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    padding: "30px",
    background: "#f4f6f8",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  heading: {
    margin: 0,
    color: "#333",
  },
  createBtn: {
    textDecoration: "none",
    background: "#1976d2",
    color: "#fff",
    padding: "8px 14px",
    borderRadius: "4px",
    fontSize: "14px",
  },
  list: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "15px",
  },
  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "6px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  title: {
    margin: "0 0 8px 0",
    color: "#222",
  },
  description: {
    fontSize: "14px",
    color: "#555",
    marginBottom: "12px",
  },
  actions: {
    display: "flex",
    justifyContent: "space-between",
  },
  editBtn: {
    textDecoration: "none",
    background: "#ffa000",
    color: "#fff",
    padding: "6px 10px",
    borderRadius: "4px",
    fontSize: "13px",
  },
  deleteBtn: {
    background: "#d32f2f",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "13px",
  },
  //   editBtn: {
  //     background: "blue",
  //     color: "#fff",
  //     border: "none",
  //     padding: "6px 10px",
  //     borderRadius: "4px",
  //     cursor: "pointer",
  //     fontSize: "13px",
  //   },
  empty: {
    textAlign: "center",
    color: "#777",
    marginTop: "50px",
  },
};

export default TaskList;
