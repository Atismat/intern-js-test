import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <div className="container nav">
        <h1>User Management</h1>
        <nav>
          <NavLink to="/">Главная</NavLink>
          <NavLink to="/users">Пользователи</NavLink>
          <NavLink to="/groups">Группы</NavLink>
        </nav>
      </div>
    </header>
  );
}