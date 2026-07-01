import { useState } from "react";
import API from "../services/api";

function TaskForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title) {
      alert("Title is required");
      return;
    }

    try {
      await API.post("/", {
        title,
        description,
        status: "Pending",
      });

      alert("Task Added Successfully!");

      setTitle("");
      setDescription("");

      window.location.reload();
    } catch (error) {
      console.log(error);
      alert("Error adding task");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Enter Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;