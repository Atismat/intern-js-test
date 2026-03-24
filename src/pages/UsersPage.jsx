import { useEffect, useMemo, useState } from "react";
import { getUsers, addUser, deleteUser } from "../api/usersApi";
import UserForm from "../components/UserForm";
import UserTable from "../components/UserTable";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: "name",
    direction: "asc"
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      setLoading(true);
      setError("");
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleAddUser(newUser) {
    try {
      const createdUser = await addUser(newUser);
      setUsers((prev) => [...prev, createdUser]);
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleDeleteUser(id) {
    try {
      await deleteUser(id);
      setUsers((prev) => prev.filter((user) => user.id !== id));
    } catch (err) {
      alert(err.message);
    }
  }

  function handleSort(key) {
    setSortConfig((prev) => ({
      key,
      direction:
        prev.key === key && prev.direction === "asc" ? "desc" : "asc"
    }));
  }

  const filteredAndSortedUsers = useMemo(() => {
    const value = search.toLowerCase();

    const filtered = users.filter((user) => {
      return (
        user.name.toLowerCase().includes(value) ||
        user.email.toLowerCase().includes(value) ||
        user.group.toLowerCase().includes(value)
      );
    });

    return [...filtered].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === "asc" ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === "asc" ? 1 : -1;
      }
      return 0;
    });
  }, [users, search, sortConfig]);

  return (
    <section>
      <div className="page-header">
        <h2>Пользователи</h2>
        <input
          type="text"
          placeholder="Поиск по имени, email или группе"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <UserForm onAdd={handleAddUser} />

      {loading && <p>Загрузка...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <UserTable
          users={filteredAndSortedUsers}
          onSort={handleSort}
          sortConfig={sortConfig}
          onDelete={handleDeleteUser}
        />
      )}
    </section>
  );
}