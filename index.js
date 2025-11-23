const express = require("express");
const path = require("path");
const app = express();
const port = 3000;

// Serve static files (like your HTML file)
app.use(express.static(path.join(__dirname, "public")));

// Send the index.html file when users visit the root URL
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/health", (req, res) => {
  res.json({ status: "healthy", uptime: process.uptime() });
});

app.listen(port, () => {
  console.log(`App running on port ${port}`);
});
