const express = require("express");
const morgan = require("morgan");
const dotenv = require("dotenv");
const colors = require("colors");
const cors = require("cors");
const connectDB = require("./config/db");
const net = require('net');


// env conf
dotenv.config();

// Connect Database
connectDB();

// Rest Object
const app = express();

// Middleware
app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

// Routes
app.use("/api/v1/todo", require("./routes/todoRoutes"));


// Port
const PORT = Number.parseInt(process.env.PORT, 10) || 8000;


// Listen
// const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`.white.bgMagenta);
});

