import { useState, useMemo } from "react";
import "./App.css";

const initialStudents = [
  { id: 1, name: "Aarav Sharma", email: "aarav@email.com", age: 20 },
  { id: 2, name: "Priya Nair", email: "priya@email.com", age: 22 },
  { id: 3, name: "Rohan Mehta", email: "rohan@email.com", age: 21 },
];

const emptyForm = { name: "", email: "", age: "" };

function validate(form) {
  const errors = {};

  if (!form.name.trim()) errors.name = "Name is required";

  if (!form.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Invalid email";

  if (!form.age) errors.age = "Age required";
  else if (+form.age < 1 || +form.age > 30)
    errors.age = "Age must be 1-30";

  return errors;
}

export default function App() {
  const [students, setStudents] = useState(initialStudents);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () =>
      students.filter(
        (s) =>
          s.name.toLowerCase().includes(search.toLowerCase()) ||
          s.email.toLowerCase().includes(search.toLowerCase())
      ),
    [students, search]
  );

  function openAdd() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  }

  function openEdit(student) {
    setForm(student);
    setEditingId(student.id);
    setShowForm(true);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit() {
    const errs = validate(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    if (editingId) {
      setStudents((prev) =>
        prev.map((s) => (s.id === editingId ? form : s))
      );
    } else {
      setStudents((prev) => [
        ...prev,
        { ...form, id: Date.now() },
      ]);
    }

    setShowForm(false);
  }

  function deleteStudent(id) {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }

  return (
    <div className="container">

      <div className="card">

        <div className="header">
          <h1>Student Manager</h1>
          <p>{students.length} students registered</p>
        </div>

        <div className="controls">
          <input
            className="search"
            placeholder="Search student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button className="btn primary" onClick={openAdd}>
            Add Student
          </button>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((s, i) => (
              <tr key={s.id}>
                <td>{i + 1}</td>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.age}</td>

                <td>
                  <button
                    className="btn small edit"
                    onClick={() => openEdit(s)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn small delete"
                    onClick={() => deleteStudent(s.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

      {showForm && (
        <div className="modal">
          <div className="modal-card">

            <h2>{editingId ? "Edit Student" : "Add Student"}</h2>

            {["name", "email", "age"].map((field) => (
              <div className="form-group" key={field}>
                <label>{field}</label>

                <input
                  name={field}
                  value={form[field]}
                  onChange={handleChange}
                  type={field === "age" ? "number" : "text"}
                />

                {errors[field] && (
                  <p className="error">{errors[field]}</p>
                )}
              </div>
            ))}

            <div className="modal-actions">
              <button className="btn cancel" onClick={() => setShowForm(false)}>
                Cancel
              </button>

              <button className="btn primary" onClick={handleSubmit}>
                Save
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}