# Smart Inventory & Equipment Management Dashboard

## 📌 Project Overview

The Smart Inventory & Equipment Management Dashboard is a full-stack web application designed to help organizations efficiently manage inventory, equipment, maintenance activities, and breakdown records through a centralized dashboard.

The system provides real-time visibility into operational assets and supports informed decision-making using analytical KPIs and dashboards.

---

## 🚀 Features

### 📦 Inventory Management

* Add, edit, and delete inventory items
* Search inventory records
* Low stock monitoring
* Inventory KPI cards

### ⚙️ Equipment Management

* Add, edit, and delete equipment records
* Equipment status tracking
* Search functionality
* Equipment summary KPIs

### 🚨 Breakdown Management

* Record equipment breakdowns
* Edit and delete breakdown records
* Search by breakdown cause
* Track downtime hours
* Monitor affected equipment

### 🛠️ Maintenance Management

* Add, edit, and delete maintenance activities
* Search maintenance records
* Preventive and corrective maintenance tracking

### 🏠 Dashboard

* Centralized navigation
* Summary KPI cards
* Easy access to all modules

---

## 🛠️ Tech Stack

### Frontend

* React
* Vite
* Material UI
* Axios

### Backend

* FastAPI
* SQLModel
* SQLite

### Development Tools

* Git
* GitHub
* VS Code

---

## 📂 Project Structure

```
Smart-Inventory-And-Equipment-Management-Dashboard
│
├── backend
│   ├── app
│   │   ├── models
│   │   ├── routers
│   │   ├── schemas
│   │   ├── database.py
│   │   └── main.py
│   └── requirements.txt
│
├── frontend
│   ├── src
│   │   ├── pages
│   │   ├── services
│   │   └── App.jsx
│   ├── public
│   ├── package.json
│   └── vite.config.js
│
└── .gitignore
```

---

## ⚙️ Installation and Setup

### Clone the Repository

```bash
git clone https://github.com/atharvmandhare2468-coder/Smart-Inventory-And-Equipment-Management-Dashboard.git
```

### Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend runs at:

```
http://localhost:8000
```

---

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## 📊 Modules Implemented

* Inventory Management
* Equipment Management
* Breakdown Management
* Maintenance Management
* Dashboard Navigation

---

## 🔮 Future Enhancements

* Dashboard with real-time KPIs
* Interactive charts and analytics
* Equipment dropdown integration
* User authentication and authorization
* Export reports to PDF/Excel
* Email notifications for low stock and maintenance schedules

---

## 👨‍💻 Author

**Atharv Mandhare**

GitHub: https://github.com/atharvmandhare2468-coder

---

## ⭐ Acknowledgements

This project was developed as part of an academic learning initiative to gain hands-on experience with full-stack application development using React and FastAPI.
