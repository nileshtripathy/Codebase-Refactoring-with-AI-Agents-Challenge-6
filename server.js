const express = require("express");
const dotenv = require("dotenv");
const confessionRoutes = require("./routes/confession.routes");

dotenv.config();

const app = express();

// Middleware to parse JSON requests
app.use(express.json());

// Routes
app.use("/api/confessions", confessionRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("Dev Confessions API is running...");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

