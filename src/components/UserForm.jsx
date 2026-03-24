import { useState } from "react";

const initialState = {
  name: "",
  email: "",
  age: "",
  group: ""
};

export default function UserForm({ onAdd }) {
  const [form, setForm] = useState(initialState);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.email || !form.age || !form.group) {
      alert("Заполни все поля");
      return;
    }

    onAdd({
      ...form,
      age: Number(form.age)
    });

    setForm(initialState);
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h3>Добавить пользователя</h3>

      <input
        type="text"
        name="name"
        placeholder="Имя"
        value={form.name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />

      <input
        type="number"
        name="age"
        placeholder="Возраст"
        value={form.age}
        onChange={handleChange}
      />

      <input
        type="text"
        name="group"
        placeholder="Группа"
        value={form.group}
        onChange={handleChange}
      />

      <button type="submit">Добавить</button>
    </form>
  );
}