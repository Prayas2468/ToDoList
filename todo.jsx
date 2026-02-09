import { useState } from "react";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  const addTodo = () => {
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text, done: false }]);
    setText("");
  };

  const toggle = (id) =>
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));

  const visible = todos.filter(t =>
    filter === "all" ? true : filter === "done" ? t.done : !t.done
  );

  const done = todos.filter(t => t.done).length;
  const pending = todos.length - done;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-4 w-80 rounded shadow">
        <h1 className="font-bold mb-2">Todo</h1>

        <div className="flex gap-2 mb-2">
          <input
            className="border px-2 py-1 flex-1 rounded"
            value={text}
            onChange={e => setText(e.target.value)}
          />
          <button onClick={addTodo} className="bg-black text-white px-3 rounded">
            Add
          </button>
        </div>

        <div className="flex gap-2 mb-2 text-sm">
          {["all", "pending", "done"].map(f => (
            <button key={f} onClick={() => setFilter(f)} className="underline">
              {f}
            </button>
          ))}
        </div>

        <ul className="mb-2">
          {visible.map(t => (
            <li key={t.id} className="flex gap-2">
              <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
              <span className={t.done ? "line-through" : ""}>{t.text}</span>
            </li>
          ))}
        </ul>

        <p className="text-sm">Pending: {pending} | Done: {done}</p>
      </div>
    </div>
  );
}
