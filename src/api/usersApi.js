const BASE_URL = "http://localhost:3001/users";

export async function getUsers() {
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error("Не удалось загрузить пользователей");
  }
  return response.json();
}

export async function addUser(user) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(user)
  });

  if (!response.ok) {
    throw new Error("Не удалось добавить пользователя");
  }

  return response.json();
}

export async function deleteUser(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE"
  });

  if (!response.ok) {
    throw new Error("Не удалось удалить пользователя");
  }
}