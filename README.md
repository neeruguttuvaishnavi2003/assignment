🚀 HRMS – Human Resource Management System

A full-stack HRMS (Human Resource Management System) built using the MERN stack + PostgreSQL + Sequelize.
This application enables organizations to manage employees, teams, authentication, and activity logs in a secure and scalable way.

📁 Project Structure
hrms/
├─ backend/
│  ├─ src/
│  │  ├─ controllers/
│  │  ├─ middlewares/
│  │  ├─ models/
│  │  ├─ routes/
│  │  ├─ db.js
│  │  └─ index.js
│  ├─ package.json
│  └─ .env
├─ frontend/
│  ├─ src/
│  │  ├─ pages/
│  │  ├─ components/
│  │  └─ services/
│  └─ package.json
└─ README.md

✨ Features
🔐 Authentication

Organisation registration

User login

JWT-based secure routes

👥 Employee Management

Add, update, delete employees

Employee listing per organisation

🧩 Team Management

Create teams

Assign employees to teams

📜 Activity Logging

Tracks all actions (auth, create, update, delete)

🏗️ Tech Stack
Backend

Node.js

Express.js

PostgreSQL

Sequelize ORM

JWT Authentication

Bcrypt for password hashing

Frontend

React

Axios

React Router

Token-based authentication

⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/yourusername/hrms.git
cd hrms

🛠️ Backend Setup
2️⃣ Install Dependencies
cd backend
npm install

3️⃣ Configure Environment Variables

Create a .env file inside /backend:

PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=yourpassword
DB_NAME=hrms_db
JWT_SECRET=supersecret123

4️⃣ Start PostgreSQL

Create a database:

CREATE DATABASE hrms_db;

5️⃣ Start Backend Server
npm run dev


Backend runs on:
👉 http://localhost:5000

🎨 Frontend Setup
6️⃣ Install Dependencies
cd ../frontend
npm install

7️⃣ Start Frontend
npm start


Frontend runs on:
👉 http://localhost:3000


🙌 Acknowledgements

Developed as a full-stack MERN + PostgreSQL HRMS system with clean architecture, modular backend, and token-based security.