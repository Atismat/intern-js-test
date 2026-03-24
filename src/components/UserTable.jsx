export default function UserTable({ users, onSort, sortConfig, onDelete }) {
  function getSortMark(key) {
    if (sortConfig.key !== key) return "";
    return sortConfig.direction === "asc" ? " ↑" : " ↓";
  }

  return (
    <div className="card">
      <table>
        <thead>
          <tr>
            <th onClick={() => onSort("name")}>Имя{getSortMark("name")}</th>
            <th onClick={() => onSort("email")}>Email{getSortMark("email")}</th>
            <th onClick={() => onSort("age")}>Возраст{getSortMark("age")}</th>
            <th onClick={() => onSort("group")}>Группа{getSortMark("group")}</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.age}</td>
                <td>{user.group}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => onDelete(user.id)}
                  >
                    Удалить
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">Пользователи не найдены</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}