// utils/bmi.js — pure functions for BMI logic (no Express code here)

// Server-side validation: value must be present, a finite number and > 0
function isValidPositiveNumber(value) {
  if (value === undefined || value === null || String(value).trim() === '') {
    return false;
  }
  const num = Number(value);
  return Number.isFinite(num) && num > 0;
}

// BMI = weight (kg) / height^2 (m)
function calculateBMI(weightKg, heightM) {
  return weightKg / (heightM * heightM);
}

// Returns the category name and a CSS class used for color-coding
function getCategory(bmi) {
  if (bmi < 18.5) return { name: 'Underweight', cssClass: 'underweight' };
  if (bmi < 25) return { name: 'Normal weight', cssClass: 'normal' };
  if (bmi < 30) return { name: 'Overweight', cssClass: 'overweight' };
  return { name: 'Obese', cssClass: 'obese' };
}

module.exports = { isValidPositiveNumber, calculateBMI, getCategory };
