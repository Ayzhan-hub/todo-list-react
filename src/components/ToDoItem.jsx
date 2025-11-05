import { IoMdCheckmark } from "react-icons/io";
import { FaTrashCan } from "react-icons/fa6";

export default function ToDoItem({ title, isCompleted, toggleTaskCompletion, deleteTask }) {
  const classNames = isCompleted ? "todo todo__completed" : "todo";

  return (
    <li className={classNames}>
      <span className="todo-border"></span>
      <div className="todo-part">
        <div className="todo-toggle__outer" onClick={() => toggleTaskCompletion(title)}>
          {isCompleted ? (
            <div className="todo-toggle__inner">
              <IoMdCheckmark className="todo-check" />
            </div>
          ) : null}
        </div>
        <h4 className="todo-title">{title}</h4>
      </div>
      <div className="todo-part">
        <FaTrashCan className="todo-delete" onClick={() => deleteTask(title)} />
      </div>
    </li>
  );
}

<li className="todo todo__completed">
  <span className="todo-border"></span>
  <div className="todo-part">
    <div className="todo-toggle__outer">
      <div className="todo-toggle__inner">
        <IoMdCheckmark className="todo-check" />
      </div>
    </div>
    <h4 className="todo-title">Посмотреть серию сериала</h4>
  </div>
  <div className="todo-part">
    <FaTrashCan className="todo-delete" />
  </div>
</li>;
