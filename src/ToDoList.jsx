import { useEffect, useState } from "react";
function ToDoList() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      return JSON.parse(saved);
    } 
  });
  const [newTask, setNewTask] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [newText, setNewText] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleInputChange = (e) => {
    setNewTask(e.target.value);
  };
  const handleAddTask = () => {
    if (newTask.trim() === "") return;
    setTasks((t) => [...t, newTask]);
    setNewTask("");
  };
  const handleDeleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };
  const editTask = (index, newText) => {
    setTasks(tasks.map((task, i) => (i === index ? newText : task)));
  };
  const handleMoveTaskUp = (index) => {
    if (index > 0) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index - 1]] = [
        updatedTasks[index - 1],
        updatedTasks[index],
      ];
      setTasks(updatedTasks);
    }
  };
  const handleMoveTaskDown = (index) => {
    if (index < tasks.length - 1) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index + 1]] = [
        updatedTasks[index + 1],
        updatedTasks[index],
      ];
      setTasks(updatedTasks);
    }
  };

  return (
    <div className="to-do-list">
      <div className="header">
        <h1>To-do List</h1>
        <div>
          <input
            id="taskInput"
            type="text"
            placeholder="Enter a task..."
            value={newTask}
            onChange={handleInputChange}
          />
          <button className="add-task-btn" onClick={handleAddTask}>
            Add
          </button>
        </div>
      </div>
      {tasks.length > 0 && (
        <ol>
          {tasks.map((task, index) => (
            <li key={index}>
              {editingIndex === index ? (
                <>
                  <input
                    className="editInput text"
                    type="text"
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                  />
                  <button
                    className="save-task-btn "
                    onClick={() => {
                      editTask(index, newText);
                      setEditingIndex(null);
                      setNewText("");
                    }}
                  >
                    Save
                  </button>
                </>
              ) : (
                <>
                  <span className="text tasks">{task}</span>
                  <button
                    className="edit-task-btn"
                    onClick={() => {
                      setEditingIndex(index);
                      setNewText(task);
                    }}
                  >
                    Edit
                  </button>
                </>
              )}

              <button
                className="delete-task-btn"
                onClick={() => {
                  handleDeleteTask(index);
                }}
              >
                Delete
              </button>
              <button
                className="move-up-btn"
                onClick={() => {
                  handleMoveTaskUp(index);
                }}
              >
                👆
              </button>
              <button
                className="move-down-btn"
                onClick={() => {
                  handleMoveTaskDown(index);
                }}
              >
                👇
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
export default ToDoList;
