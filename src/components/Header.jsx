import appLogo from "../assets/img/bars.svg";

export default function Header() {
  return (
    <header className="app-header">
      <img src={appLogo} alt="Логотип ToDo" className="header-logo" />
      <h1 className="header-title">ToDoApp</h1>
    </header>
  );
}
