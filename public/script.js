// public/script.js — client-side validation (runs in the browser)
document.getElementById('bmi-form').addEventListener('submit', (event) => {
  const weight = Number(document.getElementById('weight').value);
  const height = Number(document.getElementById('height').value);
  const message = document.getElementById('client-message');

  const weightOk = Number.isFinite(weight) && weight > 0;
  const heightOk = Number.isFinite(height) && height > 0;

  if (!weightOk || !heightOk) {
    event.preventDefault(); // stop sending the form to the server
    message.textContent = 'Please enter positive numbers for both weight and height.';
    message.classList.remove('hidden');
    return;
  }

  // Friendly hint: height should be in meters, not centimeters
  if (height > 3) {
    event.preventDefault();
    message.textContent = 'Height looks like centimeters. Please enter it in meters (e.g. 1.75).';
    message.classList.remove('hidden');
    return;
  }

  message.classList.add('hidden');
});
