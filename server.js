// server.js — entry point of the BMI Calculator application
const express = require('express');
const path = require('path');
const bmiRoutes = require('./routes/bmiRoutes');

const app = express();
const PORT = 3000;

// Built-in middleware: parses form data (application/x-www-form-urlencoded)
// so that POST form fields are available in req.body
app.use(express.urlencoded({ extended: true }));

// Serve static files (CSS, client-side JS) from the "public" folder
app.use(express.static(path.join(__dirname, 'public')));

// Connect all BMI routes (GET / and POST /calculate-bmi)
app.use('/', bmiRoutes);

// 404 handler — runs when no route matched
app.use((req, res) => {
  res.status(404).send('<h1>404 - Page not found</h1><a href="/">Go back</a>');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
