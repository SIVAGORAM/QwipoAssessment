# QwipoAssessment

A full-stack web application for managing customers and their addresses.  
Includes a **React.js frontend** and a **Node.js + Express.js backend** with **MongoDB** database.

---

## Features
- Create, read, update, and delete customers
- Manage multiple addresses per customer
- Search customers by various parameters
- Responsive frontend with React.js
- RESTful API with Node.js and Express.js

---

## Technologies Used

**Frontend:** React.js, Axios, HTML5, CSS3, JavaScript  
**Backend:** Node.js, Express.js, MongoDB, Mongoose

---

## Project Structure

QwipoAssessment/
│
├── backend/
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── server.js
│ └── package.json
│
├── frontend/
│ ├── public/
│ ├── src/
│ │ ├── components/
│ │ ├── pages/
│ │ ├── api/
│ │ │ └── customerapi.js
│ │ ├── App.js
│ │ └── index.js
│ └── package.json
│
└── README.md

---

## Installation

### 1. Clone the repository
```bash
git clone https://github.com/SIVAGORAM/QwipoAssessment.git
cd QwipoAssessment

2. Install backend dependencies
cd backend
npm install


3. Install frontend dependencies
cd ../frontend
npm install

Running the Project
Start backend
cd backend
npm start

Start frontend
cd frontend
npm start


Frontend: http://localhost:3000

Backend: http://localhost:3000/api/customers
