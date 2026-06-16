import { useEffect, useState } from "react";
import api from "../api/axios";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [weddings, setWeddings] = useState([]);
  const [editingTask, setEditingTask] = useState(null);

  const updateStatus = async (id, newStatus) => {
  try {
    await api.put(`/tasks/${id}`, { status: newStatus });
    fetchTasks();
  } catch (err) {
    alert("Erreur update status");
  }
};

  const [form, setForm] = useState({
    title: "",
    description: "",
    wedding: "",
  });

  useEffect(() => {
  const fetchWeddings = async () => {
    const { data } = await api.get("/weddings");
    setWeddings(data);
  };

  fetchWeddings();
  fetchTasks();
}, []);

  console.log("TOKEN =", localStorage.getItem("token"));
  // ✅ FETCH TASKS
  const fetchTasks = async () => {
    try {
      const { data } = await api.get("/tasks");
      setTasks(data);
    } catch (err) {
      setError("Impossible de charger les tâches");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ✅ CREATE TASK
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (editingTask) {
      await api.put(`/tasks/${editingTask._id}`, form);
      setEditingTask(null);
    } else {
      await api.post("/tasks", form);
    }

    setForm({ title: "", description: "", wedding: "" });
    fetchTasks();
  } catch (err) {
    alert("Erreur");
  }
};

  // ✅ DELETE TASK
  const deleteTask = async (id) => {
    if (!window.confirm("Supprimer cette tâche ?")) return;

    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) {
      alert("Erreur suppression");
    }
  };

  const startEdit = (task) => {
  setEditingTask(task);
  setForm({
    title: task.title,
    description: task.description,
    wedding: task.wedding?._id || task.wedding,
  });
};

  // UI STATES
  if (loading) return <div>Loading...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
   <div>
  {/* HEADER */}
  <div className="d-flex justify-content-between align-items-center mb-4">
    <h2>Mes tâches</h2>
  </div>

  {/* FORM CARD */}
  <div className="card shadow-sm mb-4">
    <div className="card-body">
      <h5 className="mb-3">Créer une tâche</h5>

      <form onSubmit={handleSubmit} className="row g-2">
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Title"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
          />
        </div>

        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={form.wedding}
            onChange={(e) =>
              setForm({ ...form, wedding: e.target.value })
            }
          >
            <option value="">Select wedding</option>
            {weddings.map((w) => (
              <option key={w._id} value={w._id}>
                {w.name}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-1 d-grid">
          <button type="submit" className="btn btn-danger">
            +
          </button>
        </div>
      </form>
    </div>
  </div>

  {/* TASKS GRID */}
  <div className="row g-3">
    {tasks.map((task) => (
      <div key={task._id} className="col-md-6 col-lg-4">
        <div className="card h-100 shadow-sm">
          <div className="card-body">
            <button
  className="btn btn-outline-primary btn-sm"
  onClick={() => startEdit(task)}
>
  Edit
</button>
            <h5 className="card-title">{task.title}</h5>
            <p className="text-muted small mb-2">
  💍 {task.wedding?.name || "Aucun mariage"}
</p>

            <p className="card-text text-muted">
              {task.description}
            </p>

            {/* STATUS BADGE */}
            <p className="mb-3">
              <span
                className={`badge ${
                  task.status === "done"
                    ? "bg-success"
                    : task.status === "in-progress"
                    ? "bg-warning text-dark"
                    : "bg-secondary"
                }`}
              >
                {task.status}
              </span>
            </p>

            {/* BUTTONS */}
            <div className="d-flex flex-wrap gap-2">
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={() => updateStatus(task._id, "todo")}
              >
                To Do
              </button>

              <button
                className="btn btn-outline-warning btn-sm"
                onClick={() =>
                  updateStatus(task._id, "in-progress")
                }
              >
                Doing
              </button>

              <button
                className="btn btn-outline-success btn-sm"
                onClick={() => updateStatus(task._id, "done")}
              >
                Done
              </button>

              <button
                className="btn btn-outline-danger btn-sm ms-auto"
                onClick={() => deleteTask(task._id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>
  );
}