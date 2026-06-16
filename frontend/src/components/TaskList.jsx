import { useEffect, useState } from "react";
import axios from "axios";
import Dashboard from "./Dashboard";

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/tasks"
    );

    setTasks(res.data);
  };

  const deleteTask = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/tasks/${id}`
    );

    fetchTasks();
  };

  const completeTask = async (id) => {
    await axios.put(
      `http://localhost:5000/api/tasks/${id}`,
      {
        status: "Completed",
      }
    );

    fetchTasks();
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All"
        ? true
        : task.status === filter;

    return matchesSearch && matchesFilter;
  });

  const getPriorityClass = (priority) => {
    switch (priority) {
      case "Urgent":
        return "urgent";
      case "High":
        return "high";
      case "Medium":
        return "medium";
      default:
        return "low";
    }
  };

  return (
    <>
      <Dashboard tasks={tasks} />

      <div className="toolbar">
        <input
          type="text"
          placeholder="Search Tasks..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={filter}
          onChange={(e) =>
            setFilter(e.target.value)
          }
        >
          <option>All</option>
          <option>Pending</option>
          <option>Completed</option>
        </select>
      </div>

      <div className="task-container">
        {filteredTasks.map((task) => (
          <div
            className="task-card"
            key={task._id}
          >
            <h3>{task.title}</h3>

            <span
              className={`priority-badge ${getPriorityClass(
                task.priority
              )}`}
            >
              {task.priority}
            </span>

            <p>
              📁 {task.project}
            </p>

            <p>
              🏷️ {task.category}
            </p>

            <p>
              📅{" "}
              {task.deadline
                ? new Date(
                    task.deadline
                  ).toLocaleDateString()
                : "No Deadline"}
            </p>

            <p>
              Status:
              <strong>
                {" "}
                {task.status}
              </strong>
            </p>

            <div className="btn-group">
              <button
                className="complete-btn"
                onClick={() =>
                  completeTask(task._id)
                }
              >
                Complete
              </button>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteTask(task._id)
                }
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default TaskList;