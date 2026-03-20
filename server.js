const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const assignmentRoutes = require("./routes/assignmentRoutes");

dotenv.config();

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Connect to MongoDB
connectDB();

// Home route
app.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Department Task Management API</title>
      </head>
      <body style="font-family: Arial, sans-serif; padding: 30px; line-height: 1.6;">
        <h1>Department Task Management API</h1>
        <p>This project provides CRUD operations for weekly lab task assignments.</p>
        
        <h3>Available Endpoints:</h3>
        <ul>
          <li><b>POST</b> /api/assignments</li>
          <li><b>GET</b> /api/assignments</li>
          <li><b>PUT</b> /api/assignments/:id</li>
          <li><b>DELETE</b> /api/assignments/:id</li>
        </ul>

        <p>Server is running successfully on port ${process.env.PORT || 5000}.</p>
      </body>
    </html>
  `);
});

// API routes
app.use("/api/assignments", assignmentRoutes);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});