import ToDoItem from "./ToDoItem";

// 0 - All: all tasks
// 1 - Completed -> isCompleted: true
// 2 - NotCompleted -> isCompleted: false

export default function ToDoList({ tasks, activeIndex, toggleTaskCompletion, deleteTask }) {
  function filterTasks(tasks, activeIndex) {
    if (activeIndex === 2) {
      return tasks.filter(item => !item.isCompleted);
    } else if (activeIndex === 1) {
      return tasks.filter(item => item.isCompleted);
    } else {
      return tasks;
    }
  }

  return (
    <ul className="todo-list">
      {filterTasks(tasks, activeIndex).map((task, idx) => (
        <ToDoItem
          title={task.name}
          isCompleted={task.isCompleted}
          toggleTaskCompletion={toggleTaskCompletion}
          deleteTask={deleteTask}
          key={idx}
        />
      ))}
    </ul>
  );
}
