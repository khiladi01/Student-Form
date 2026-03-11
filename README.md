# 🎓 Students Table

A simple and clean React app to manage student records with full CRUD operations — all handled on the frontend using in memory state.

---

## ✨ Features

- **View Students** — displays all students in a clean table
- **Add Student** — form with validation (name, email, age)
- **Edit Student** — pre-filled form with the same validations
- **Delete Student** — confirmation dialog before deleting
- **Search** — filter students by name or email in real time
- **Download CSV** — export filtered data as a `.csv` file
- **Simulated Loading** — 700ms delay on all operations
- **Responsive** — works on desktop, tablet, and mobile

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| React.js | UI and state management |
| CSS (App.css) | Styling and layout |
| Vite | Development and build tool |

No external UI libraries used — pure React + CSS.

---

## 📁 Project Structure

```
src/
├── App.jsx       # Main component (table, modals, logic)
├── App.css       # All styles
└── main.jsx      # React entry point
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/students-table.git
cd students-table
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for production

```bash
npm run build
```

---

## 🌐 Deployment

This project is deployed on **Vercel / Netlify**.

**Live URL:** [Student Table](https://student-table-inky.vercel.app/)

### Deploy on Vercel

```bash
npm install -g vercel
vercel
```

### Deploy on Vercel

```bash
npm run build
# Upload the dist/ folder to Netlify
```

---

## ✅ Validation Rules

| Field | Rule |
|-------|------|
| Name  | Required, cannot be empty |
| Email | Required, must be a valid email format |
| Age   | Required, must be a number between 1 and 100 |

---

## 📸 Screenshots

> <img width="1918" height="869" alt="Screenshot 2026-03-12 005455" src="https://github.com/user-attachments/assets/d8b0d682-d4bd-422c-9f8b-722542666582" />


---

## 👤 Author

**Your Name**
- GitHub: [https://github.com/khiladi01](https://github.com/khiladi01)
- Email: raushanraj.tech.ai@gmail.com
