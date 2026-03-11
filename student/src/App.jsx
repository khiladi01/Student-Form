import { useState, useMemo } from "react";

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
    errors.email = "Enter a valid email";
  if (!form.age) errors.age = "Age is required";
  else if (+form.age < 1 || +form.age > 30) errors.age = "Age must be 1-30";
  return errors;
}

export default function App() {
  const [students, setStudents] = useState(initialStudents);
  const [nextId, setNextId] = useState(4);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [loading, setLoading] = useState(false);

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
    setErrors({});
    setEditingId(null);
    setShowForm(true);
  }

  function openEdit(student) {
    setForm({ name: student.name, email: student.email, age: String(student.age) });
    setErrors({});
    setEditingId(student.id);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setErrors({});
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function handleSubmit() {
    const errs = validate(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      if (editingId !== null) {
        setStudents((prev) =>
          prev.map((s) =>
            s.id === editingId ? { ...s, ...form, age: +form.age } : s
          )
        );
      } else {
        setStudents((prev) => [
          ...prev,
          { id: nextId, ...form, age: +form.age },
        ]);
        setNextId((n) => n + 1);
      }
      setLoading(false);
      setShowForm(false);
    }, 700);
  }

  function handleDelete() {
    setLoading(true);
    setTimeout(() => {
      setStudents((prev) => prev.filter((s) => s.id !== deleteTarget.id));
      setDeleteTarget(null);
      setLoading(false);
    }, 700);
  }

  function downloadCSV() {
    const header = "Name,Email,Age";
    const rows = filtered.map((s) => `${s.name},${s.email},${s.age}`);
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "students.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div style={{ maxWidth: 800, margin: "40px auto", padding: "0 16px", fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: 24, marginBottom: 4 }}>Students Table</h1>
      <p style={{ color: "#666", marginBottom: 24 }}>{students.length} students total</p>

      {/* Controls */}
      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        <input
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1, padding: "8px 12px", border: "1px solid #ccc", borderRadius: 6, fontSize: 14 }}
        />
        <button onClick={openAdd} style={btnStyle("#2563eb")}>+ Add Student</button>
        <button onClick={downloadCSV} style={btnStyle("#16a34a")}>⬇ Download CSV</button>
      </div>

      {/* Table */}
      <div style={{ border: "1px solid #e5e7eb", borderRadius: 8, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead style={{ background: "#f9fafb" }}>
            <tr>
              {["#", "Name", "Email", "Age", "Actions"].map((h) => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", borderBottom: "1px solid #e5e7eb", color: "#374151", fontWeight: 600 }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ padding: 32, textAlign: "center", color: "#9ca3af" }}>
                  No students found.
                </td>
              </tr>
            ) : (
              filtered.map((s, i) => (
                <tr key={s.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                  <td style={tdStyle}>{i + 1}</td>
                  <td style={{ ...tdStyle, fontWeight: 500 }}>{s.name}</td>
                  <td style={tdStyle}>{s.email}</td>
                  <td style={tdStyle}>{s.age}</td>
                  <td style={tdStyle}>
                    <button onClick={() => openEdit(s)} style={smallBtn("#2563eb")}>Edit</button>
                    <button onClick={() => setDeleteTarget(s)} style={{ ...smallBtn("#dc2626"), marginLeft: 6 }}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      {showForm && (
        <Modal title={editingId ? "Edit Student" : "Add Student"} onClose={closeForm}>
          {["name", "email", "age"].map((field) => (
            <div key={field} style={{ marginBottom: 14 }}>
              <label style={{ display: "block", marginBottom: 4, fontSize: 13, fontWeight: 500, textTransform: "capitalize" }}>
                {field}
              </label>
              <input
                name={field}
                type={field === "age" ? "number" : field === "email" ? "email" : "text"}
                value={form[field]}
                onChange={handleChange}
                style={{
                  width: "100%", padding: "8px 12px", borderRadius: 6, fontSize: 14,
                  border: errors[field] ? "1px solid #dc2626" : "1px solid #d1d5db",
                  boxSizing: "border-box"
                }}
              />
              {errors[field] && <p style={{ color: "#dc2626", fontSize: 12, margin: "4px 0 0" }}>{errors[field]}</p>}
            </div>
          ))}
          <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
            <button onClick={closeForm} style={btnStyle("#6b7280")}>Cancel</button>
            <button onClick={handleSubmit} disabled={loading} style={btnStyle("#2563eb")}>
              {loading ? "Saving..." : editingId ? "Save Changes" : "Add Student"}
            </button>
          </div>
        </Modal>
      )}

      {/* Delete Confirm Modal */}
      {deleteTarget && (
        <Modal title="Confirm Delete" onClose={() => setDeleteTarget(null)}>
          <p style={{ marginBottom: 20, color: "#374151" }}>
            Are you sure you want to delete <strong>{deleteTarget.name}</strong>?
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => setDeleteTarget(null)} style={btnStyle("#6b7280")}>Cancel</button>
            <button onClick={handleDelete} disabled={loading} style={btnStyle("#dc2626")}>
              {loading ? "Deleting..." : "Yes, Delete"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 16
    }}>
      <div style={{ background: "#fff", borderRadius: 10, padding: 28, width: "100%", maxWidth: 420, boxShadow: "0 10px 40px rgba(0,0,0,0.15)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>{title}</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#9ca3af" }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

const tdStyle = { padding: "10px 14px", color: "#374151" };

function btnStyle(bg) {
  return {
    background: bg, color: "#fff", border: "none",
    borderRadius: 6, padding: "8px 16px", fontSize: 14,
    cursor: "pointer", fontWeight: 500
  };
}

function smallBtn(bg) {
  return {
    background: bg, color: "#fff", border: "none",
    borderRadius: 5, padding: "4px 10px", fontSize: 12,
    cursor: "pointer"
  };
}
