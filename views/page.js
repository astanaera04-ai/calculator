// views/page.js — builds the HTML page (form + optional result or error)

// Escape user input before putting it back into HTML (prevents XSS)
function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderPage({ result = null, error = null, weight = '', height = '' } = {}) {
  const errorBlock = error
    ? `<div class="message error">${escapeHtml(error)}</div>`
    : '';

  const resultBlock = result
    ? `<div class="result ${result.category.cssClass}">
         <p class="result-label">Your BMI</p>
         <p class="result-value">${result.bmi}</p>
         <p class="result-category">${result.category.name}</p>
       </div>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main class="card">
    <h1>BMI Calculator</h1>
    <p class="subtitle">Enter your weight and height to find your Body Mass Index.</p>

    <div id="client-message" class="message error hidden"></div>
    ${errorBlock}

    <form id="bmi-form" action="/calculate-bmi" method="POST" novalidate>
      <label for="weight">Weight (kg)</label>
      <input type="number" id="weight" name="weight" step="any" min="0"
             placeholder="e.g. 70" value="${escapeHtml(weight)}">

      <label for="height">Height (m)</label>
      <input type="number" id="height" name="height" step="any" min="0"
             placeholder="e.g. 1.75" value="${escapeHtml(height)}">

      <button type="submit">Calculate BMI</button>
    </form>

    ${resultBlock}

    <ul class="legend">
      <li><span class="dot underweight"></span>Underweight &lt; 18.5</li>
      <li><span class="dot normal"></span>Normal 18.5 – 24.9</li>
      <li><span class="dot overweight"></span>Overweight 25 – 29.9</li>
      <li><span class="dot obese"></span>Obese ≥ 30</li>
    </ul>
  </main>

  <script src="/script.js"></script>
</body>
</html>`;
}

module.exports = { renderPage };
