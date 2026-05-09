# Expense Tracker Dashboard

A full-stack Expense Tracker Dashboard built using Laravel + React.
This project helps users manage expenses, track budgets, and visualize spending analytics using charts.

---

# 🚀 Tech Stack

## Backend

* Laravel 10
* Laravel Sanctum Authentication
* REST APIs
* MariaDB / MySQL
* Eloquent ORM

## Frontend

* React + Vite
* Axios
* Tailwind CSS
* Recharts
* React Hot Toast

---

# ✨ Features

## Authentication

* User Login
* Protected Dashboard
* Logout Functionality

## Expense Management

* Add Expense
* Edit Expense
* Delete Expense
* Expense Listing

## Categories

* Dynamic Category Dropdown
* Category-wise Expense Tracking

## Reports & Analytics

* Monthly Expense Summary
* Budget Status
* Category-wise Pie Chart
* Daily Expense Trend Line Chart
* Month & Year Filters

## UI Features

* Responsive Dashboard
* Tailwind CSS Modern UI
* Toast Notifications

---

# 📊 Database Relationships Flowchart

```text
                    ┌──────────────┐
                    │    Users     │
                    │--------------│
                    │ id (PK)      │
                    │ name         │
                    │ email        │
                    └──────┬───────┘
                           │ 1
          ┌────────────────┼────────────────┐
          │                │                │
     hasMany          hasMany          hasMany
          │                │                │
          ▼                ▼                ▼

   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
   │   Expenses   │  │   Incomes    │  │   Budgets    │
   │--------------│  │--------------│  │--------------│
   │ id (PK)      │  │ id (PK)      │  │ id (PK)      │
   │ user_id (FK) │  │ user_id (FK) │  │ user_id (FK) │
   │ category_id  │  │ amount       │  │ amount       │
   │ amount       │  │ source       │  │ month        │
   │ expense_date │  │ date         │  │ year         │
   │ note         │  └──────────────┘  └──────────────┘
   └──────┬───────┘
          │
          │ belongsTo
          ▼
   ┌──────────────┐
   │  Categories  │
   │--------------│
   │ id (PK)      │
   │ name         │
   │ type         │
   └──────────────┘
```

---

# ⚙️ Backend Setup

## Clone Repository

```bash
git clone <your_repo_url>
cd expense-tracker
```

## Install Dependencies

```bash
composer install
```

## Setup Environment

```bash
cp .env.example .env
```

Update database credentials inside `.env`

```env
DB_DATABASE=expense_tracker
DB_USERNAME=root
DB_PASSWORD=your_password
```

## Generate App Key

```bash
php artisan key:generate
```

## Run Migrations

```bash
php artisan migrate
```

## Start Laravel Server

```bash
php artisan serve
```

Backend runs on:

```text
http://127.0.0.1:8000
```

---

# ⚛️ Frontend Setup

## Go to frontend folder

```bash
cd expense-tracker-ui
```

## Install Dependencies

```bash
npm install
```

## Start React App

```bash
npm run dev
```

Frontend runs on:

```text
http://127.0.0.1:5173
```

---

# 🔑 API Authentication

This project uses Laravel Sanctum token authentication.

After login:

```text
Token stored in localStorage
```

Axios automatically attaches token in API requests.

---

# 📈 Dashboard Preview

## Features Included

* Expense Summary Cards
* Pie Chart Analytics
* Daily Trend Chart
* Expense CRUD
* Dynamic Filters

---

# 🧠 Learning Outcomes

* Laravel REST API Development
* React State Management
* Axios API Integration
* Eloquent Relationships
* Authentication using Sanctum
* Tailwind CSS UI Design
* Data Visualization using Recharts

---

# 📌 Future Improvements

* Dark Mode
* Export Reports (PDF/Excel)
* Recurring Expenses
* Multi-user Roles
* Email Notifications
* Advanced Filters

---

# 👨‍💻 Author

Pratap Pawar

---
