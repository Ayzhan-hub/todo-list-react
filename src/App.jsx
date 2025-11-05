import { useState, useEffect } from "react";
import Header from "./components/Header";
import CategoriesList from "./components/CategoriesList";
import ToDoList from "./components/ToDoList";
import Footer from "./components/Footer";
import "./assets/css/style.css";

function App() {
  // Категории
  const categories = ["Все", "Завершенные", "Не завершенные"];
  const [activeCategory, setActiveCategory] = useState(0);

  // Задачи
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (storedTasks) {
      setTasks(storedTasks);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function toggleTaskCompletion(nameFromArgs) {
    const updatedTasks = tasks.map(item => {
      if (item.name === nameFromArgs) {
        return {
          name: nameFromArgs,
          isCompleted: !item.isCompleted,
        };
      } else {
        return item;
      }
    });
    setTasks(updatedTasks);
  }

  function deleteTask(nameFromArgs) {
    setTasks(tasks.filter(item => item.name !== nameFromArgs));
  }

  function addTask(nameFromArgs) {
    const newTask = {
      name: nameFromArgs,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
  }

  return (
    <div className="app">
      <div className="app-main">
        <Header />
        <div className="app-dashboard">
          <CategoriesList
            categories={categories}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />
          <ToDoList
            activeIndex={activeCategory}
            tasks={tasks}
            toggleTaskCompletion={toggleTaskCompletion}
            deleteTask={deleteTask}
          />
        </div>
        <Footer addTask={addTask} />
      </div>
    </div>
  );
}

export default App;
