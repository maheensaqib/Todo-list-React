import { useState, useEffect } from "react";
import "./App.css";
import TaskInput from "./assets/components/TaskInput";
import TaskList from "./assets/components/TaskList";
import Footer from "./assets/components/Footer";

function App() {
  const [taskText, setTaskText] = useState("");
  const [tasks, setTasks] = useState(() => {
    const storedTasks = localStorage.getItem("tasks");
    return storedTasks ? JSON.parse(storedTasks) : [];
  });
  const [descriptionIndex, setDescriptionIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!taskText.trim()) return;
    setTasks([...tasks, { text: taskText, description: "", completed: false }]);
    setTaskText("");
  };

  const toggleCompletion = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const deleteTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
    if (activeDescriptionIndex === index) setActiveDescriptionIndex(null);
  };

  const editTask = (index) => {
    const newText = prompt("Edit task:", tasks[index].text);
    if (newText?.trim()) {
      const updated = [...tasks];
      updated[index].text = newText;
      setTasks(updated);
    }
  };

  const editDescription = (index) => {
    const newDescription = prompt("Enter description:", tasks[index].description);
    if (newDescription !== null) {
      const updated = [...tasks];
      updated[index].description = newDescription.trim();
      setTasks(updated);
    }
  };

  const deleteAll = () => {
    setTasks([]);
    localStorage.removeItem("tasks");
    setDescriptionIndex(null);
  };

  return (
    <div className="outer-div">
      <div className="heading">
        <p className="main-heading">MyTodo List</p>
      </div>
      <TaskInput
        taskText={taskText}
        setTaskText={setTaskText}
        addTask={addTask}
      />

      
      <TaskList
        tasks={tasks}
        descriptionIndex={descriptionIndex}
        setDescriptionIndex={setDescriptionIndex}
        toggleCompletion={toggleCompletion}
        deleteTask={deleteTask}
        editTask={editTask}
        editDescription={editDescription}
      />
     <Footer totalTasks={tasks.length} deleteAll={deleteAll}/>
    </div>
  );
}

export default App;
