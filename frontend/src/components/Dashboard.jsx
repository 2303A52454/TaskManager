function Dashboard({ tasks }) {
  const total = tasks.length;

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = total - completed;

  const urgent = tasks.filter(
    (task) => task.priority === "Urgent"
  ).length;

  return (
    <div className="dashboard">
      <div className="stat-card">
        <h2>{total}</h2>
        <p>Total Tasks</p>
      </div>

      <div className="stat-card">
        <h2>{completed}</h2>
        <p>Completed</p>
      </div>

      <div className="stat-card">
        <h2>{pending}</h2>
        <p>Pending</p>
      </div>

      <div className="stat-card">
        <h2>{urgent}</h2>
        <p>Urgent</p>
      </div>
    </div>
  );
}

export default Dashboard;