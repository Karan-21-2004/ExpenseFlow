# 💸 ExpenseFlow

### Smart Expense Tracking & Financial Management

ExpenseFlow is a full-stack expense management application designed to help users record, manage, and monitor their daily expenses through a clean and responsive interface.

The application is built using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)**.

## 🚀 Features

- 📊 Expense dashboard with summary cards
- ➕ Add new expense records
- 📋 View expense transaction history
- 🗑️ Delete expense records
- 🔎 Search expenses by name
- 📈 Visual expense analytics and charts
- 💾 Persistent data storage using MongoDB
- 📱 Responsive user interface

## 📸 Application Screenshots

### Dashboard

![ExpenseFlow Dashboard](./screenshots/dashboard.png)

### Recent Expenses

![ExpenseFlow Recent Expenses](./screenshots/expenses.png)

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| HTML5 & CSS3 | UI and styling |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | NoSQL database |
| Mongoose | Database connectivity and modeling |
| Chart.js | Expense analytics and charts |
| Vite | Frontend development and build |

## 🏗️ System Architecture

```text
React Frontend
      |
      | Fetch API (HTTP / JSON)
      v
Node.js + Express.js
      |
      | REST API
      v
Mongoose ODM
      |
      v
MongoDB Database
```

## 📂 Project Structure

```text
ExpenseFlow/
│
├── src/
│   ├── components/
│   │   ├── ExpenseChart.jsx
│   │   ├── ExpenseForm.jsx
│   │   ├── ExpenseList.jsx
│   │   └── SummaryCard.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Expense.js
│   ├── controllers/
│   │   └── expenseController.js
│   ├── routes/
│   │   └── expenseRoutes.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
├── screenshots/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Prerequisites

Install the following software:

- Node.js
- MongoDB Community Server
- MongoDB Compass
- Visual Studio Code

### 2. Clone the Repository

```bash
git clone https://github.com/Karan-21-2004/ExpenseFlow.git
cd ExpenseFlow
```

### 3. Install Frontend Dependencies

From the project root directory:

```bash
npm install
```

### 4. Install Backend Dependencies

```bash
cd server
npm install
```

### 5. Configure MongoDB

Start your local MongoDB Community Server.

Open MongoDB Compass and connect using:

```text
mongodb://127.0.0.1:27017
```

The application uses the following database and collection:

**Database:** `expenseflow`

**Collection:** `expenses`

MongoDB and Mongoose will create the database and collection automatically when the first expense is saved, if they do not already exist.

### 6. Configure Environment Variables

Create a `.env` file inside the `server` directory.

Add the following configuration:

```env
MONGO_URI=mongodb://127.0.0.1:27017/expenseflow
PORT=5000
```

Never commit your actual `.env` file to GitHub.

### 7. Start the Backend Server

From the `server` directory:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### 8. Start the Frontend

Open another terminal in the project root directory:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

### 9. Build the Frontend

From the project root directory:

```bash
npm run build
```

The production build will be generated inside the `dist` directory.

## 🔗 API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses` | Retrieve all expenses |
| POST | `/api/expenses` | Add a new expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

## 🔐 Security

- Database connection details are stored in environment variables.
- Environment files are excluded through `.gitignore`.
- MongoDB is accessed through Mongoose.
- Never commit passwords or private configuration files.

## 🔮 Future Improvements

- User authentication and authorization
- Monthly and yearly expense reports
- Budget planning and tracking
- Export expense reports
- Advanced financial analytics

## 👨‍💻 Developer

**Karan**

B.Tech Computer Science & Engineering

GitHub: [Karan-21-2004](https://github.com/Karan-21-2004)

---

⭐ If you find this project useful, consider giving it a star!