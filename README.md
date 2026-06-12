# Customer Support Ticket System

Welcome to the Customer Support Ticket System! This is a simple, beginner-friendly full-stack web application built using the MERN stack (MongoDB, Express, React, Node.js). 

## 🚀 What It Does
- **Dashboard:** Shows your total, open, in-progress, and closed tickets at a quick glance.
- **Create Tickets:** Easily submit new customer issues using a clean, validated form.
- **Ticket List:** View all your tickets in a simple table.
- **Search & Filter:** Find specific tickets instantly just by typing.
- **Ticket Details:** Open a ticket to update its status or add new timeline notes to track progress.

## 💻 Tech Stack
- **Frontend:** React.js (Vite) + Tailwind CSS for styling.
- **Backend:** Node.js + Express.js
- **Database:** MongoDB (using Mongoose)

## 📁 Project Structure
The project is split into two main folders to keep things organized:
- **`Frontend/`** - Contains all the visual React code, pages, and components.
- **`Backend/`** - Contains the server logic, API routes, and database connection.

---

## 🛠️ How to Run It Locally

You will need to run the Backend and the Frontend at the same time in two separate terminal windows.

### Step 1: Start the Backend Server
Open your first terminal and run these commands:
```bash
cd Backend
npm install
npm run dev
```

### Step 2: Start the Frontend App
Open a second, new terminal and run these commands:
```bash
cd Frontend
npm install
npm run dev
```

---

## 🔑 Database Setup (Optional)
The backend is already configured to connect to a default database. If you want to use your own MongoDB database, simply create a file named `.env` inside the `Backend/` folder and add this line:
```env
MONGO_URI=your_mongodb_connection_string_here
PORT=5000
```
