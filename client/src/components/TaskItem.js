import API from "../services/api";

function TaskItem({ task }) {
  const deleteTask = async () => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      await API.delete(`/${task._id}`);
      alert("Task Deleted Successfully!");
      window.location.reload();
    } catch (error) {
      console.log(error);
      alert("Error deleting task");
    }
  };

  const updateTask = async () => {
    try {
      await API.put(`/${task._id}`, {
        ...task,
        status: task.status === "Pending" ? "Completed" : "Pending",
      });

      alert("Task Updated!");
      window.location.reload();
    } catch (error) {
      console.log(error);
      alert("Error updating task");
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        marginBottom: "10px",
        borderRadius: "8px",
      }}
    >
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p><b>Status:</b> {task.status}</p>

      <button onClick={updateTask}>
        Mark as {task.status === "Pending" ? "Completed" : "Pending"}
      </button>

      <button
        onClick={deleteTask}
        style={{ marginLeft: "10px", color: "red" }}
      >
        Delete
      </button>
    </div>
  );
}

export default TaskItem;