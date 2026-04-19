import { useState } from "react";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [form, setForm]   = useState({ text: "", start: "", end: "" });
  const [edit, setEdit]   = useState(null);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  function add() {
    if (!form.text || !form.start || !form.end) return alert("All fields required!");
    if (edit !== null) {
      setTodos(todos.map((t, i) => i === edit ? form : t));
      setEdit(null);
    } else {
      setTodos([...todos, form]);
    }
    setForm({ text: "", start: "", end: "" });
  }

  function remove(i)    { setTodos(todos.filter((_, j) => j !== i)); }
  function startEdit(i) { setForm(todos[i]); setEdit(i); }

  return (
    <div style={{ maxWidth: 550, margin: "40px auto", fontFamily: "sans-serif", padding: 20 }}>
      <h2>TODO App</h2>

      <input name="text" value={form.text} onChange={handle}
        placeholder="Enter task" style={{ ...inp, width: "95%", marginBottom: 8 }} /><br/>

      <label>Start: </label>
      <input name="start" type="datetime-local" value={form.start} onChange={handle} style={inp} />
      <br/><br/>
      <label>End: &nbsp; </label>
      <input name="end" type="datetime-local" value={form.end} onChange={handle} style={inp} />
      <br/><br/>

      <button onClick={add} style={btn}>{edit !== null ? "Update" : "Add"}</button>

      {todos.length === 0 && <p>No tasks yet!</p>}
      <ul style={{ padding: 0 }}>
        {todos.map((t, i) => (
          <li key={i} style={li}>
            <div>
              <strong>{t.text}</strong>
              <div style={{ color: "#888", fontSize: 13 }}>
                From: {t.start.replace("T", " ")}
              </div>
              <div style={{ color: "#888", fontSize: 13 }}>
                To: &nbsp; {t.end.replace("T", " ")}
              </div>
            </div>
            <div>
              <button onClick={() => startEdit(i)} style={ebtn}>Edit</button>
              <button onClick={() => remove(i)}    style={dbtn}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const inp  = { padding: 8, border: "1px solid #ccc", borderRadius: 4 };
const btn  = { padding: "8px 14px", background: "#333", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" };
const ebtn = { padding: "4px 10px", background: "#f0a500", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer", marginRight: 6 };
const dbtn = { padding: "4px 10px", background: "tomato", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" };
const li   = { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #eee", listStyle: "none" };