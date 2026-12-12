// routes/bmiRoutes.js — all routes of the BMI calculator
const express = require('express');
const { isValidPositiveNumber, calculateBMI, getCategory } = require('../utils/bmi');
const { renderPage } = require('../views/page');

const router = express.Router();

// GET / — show the empty HTML form
router.get('/', (req, res) => {
  res.send(renderPage());
});

// POST /calculate-bmi — read form data, validate, calculate, show result
router.post('/calculate-bmi', (req, res) => {
  const { weight, height } = req.body;

  // Server-side validation (never trust only the browser)
  if (!isValidPositiveNumber(weight) || !isValidPositiveNumber(height)) {
    return res.status(400).send(
      renderPage({
        error: 'Invalid input: weight and height must be numbers greater than 0.',
        weight,
        height,
      })
    );
  }

  const weightKg = Number(weight);
  const heightM = Number(height);

  const bmi = calculateBMI(weightKg, heightM);
  const category = getCategory(bmi);

  res.send(
    renderPage({
      result: { bmi: bmi.toFixed(2), category },
      weight: weightKg,
      height: heightM,
    })
  );
});

module.exports = router;
