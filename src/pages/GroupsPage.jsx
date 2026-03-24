import { useEffect, useState } from "react";
import { getUsers } from "../api/usersApi";

export default function GroupsPage() {
  const [groups, setGroups] = useState({});

  useEffect(() => {
    async function loadData() {
      const users = await getUsers();

      const grouped = users.reduce((acc, user) => {
        if (!acc[user.group]) {
          acc[user.group] = [];
        }
        acc[user.group].push(user);
        return acc;
      }, {});

      setGroups(grouped);
    }

    loadData();
  }, []);

  return (
    <section>
      <h2>Группы пользователей</h2>
      <div className="groups-grid">
        {Object.entries(groups).map(([groupName, users]) => (
          <div key={groupName} className="card">
            <h3>{groupName}</h3>
            <p>Количество пользователей: {users.length}</p>
            <ul>
              {users.map((user) => (
                <li key={user.id}>
                  {user.name} — {user.email}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}