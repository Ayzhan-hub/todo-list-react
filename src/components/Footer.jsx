import { useState } from "react";
import { GoPlus } from "react-icons/go";

export default function Footer({ addTask }) {
  const [inputName, setInputName] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const buttonClassNames = isOpen ? "footer-btn footer-btn__rotated" : "footer-btn";

  function toggleForm() {
    setIsOpen(!isOpen);
  }

  function submitForm(e) {
    e.preventDefault();

    if (inputName.trim() === "") {
      alert("Введите название задачи!");
      return;
    }

    addTask(inputName);
    setInputName("");
    setIsOpen(false);
  }

  return (
    <footer className="app-footer">
      {isOpen ? (
        <form action="#" className={isOpen ? "form" : "form hide"} onSubmit={e => submitForm(e)}>
          <input
            type="text"
            placeholder="Введите..."
            className="form-input"
            value={inputName}
            onChange={event => setInputName(event.target.value)}
          />
          <button className="form-btn">Добавить</button>
        </form>
      ) : (
        <div></div>
      )}
      <button className={buttonClassNames} onClick={toggleForm}>
        <GoPlus />
      </button>
    </footer>
  );
}
