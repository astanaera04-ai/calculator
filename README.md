# Assignment 1: BMI Calculator with Routing in Node.js

**Name:** Urazbek Bek
**Group:** SE-2512
**Course:** Server-Side Programming Fundamentals with Node.js

---

## Objective

The goal of this assignment is to learn Node.js routing and how to handle HTTP requests with Express.
I built a simple BMI (Body Mass Index) calculator web service: the user enters weight and height in an HTML form,
the server calculates the BMI and returns the result with its category on the web page.

---

## How to Run

```bash
git clone https://github.com/astanaera04-ai/calculator.git
cd calculator
npm install
npm start          # or: node server.js
```

Then open **http://localhost:3000** in the browser.

---

## Project Structure

```
bmi-calculator/
├── public/
│   ├── script.js       # client-side validation (browser)
│   └── style.css       # styles, color-coded results, responsive layout
├── routes/
│   └── bmiRoutes.js    # GET / and POST /calculate-bmi
├── utils/
│   └── bmi.js          # validation, BMI formula, category logic
├── views/
│   └── page.js         # HTML page template (form + result)
├── screenshots/        # screenshots for this report
├── .gitignore
├── package.json
└── server.js           # Express server, middleware, port 3000
```

Each file has one responsibility: `server.js` only configures the app, routes live in `routes/`,
the business logic (formula and categories) lives in `utils/`, and the HTML lives in `views/`.

---

## Step 1 – Create a new Node.js project

I checked that Node.js is installed, initialized the project with `npm init -y` and installed Express with `npm install express`.
In `package.json` I set `main` to `server.js` and added the `start` script.

![Step 1 – npm init and install express](screenshots/01-npm-init.png)

### Project structure

![Project structure](screenshots/02-project-structure.png)

---

## Step 2 – Create an Express server

In `server.js` I created an Express app that listens on **port 3000**:

```js
const express = require('express');
const app = express();
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
```

![Step 2 – Server running on port 3000](screenshots/03-server-running.png)

---

## Step 3 – Middleware & request parsing

I enabled the built-in body-parsing middleware so that POST form data is available in `req.body`.
I also used `express.static` to serve the CSS and JS files from the `public` folder.

```js
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/', bmiRoutes);
```

Without `express.urlencoded`, `req.body` would be `undefined` and the server could not read the form fields.

---

## Step 4 – BMI calculator endpoints

Routes are defined in `routes/bmiRoutes.js` using `express.Router()`.

### GET `/` – HTML form

Returns the page with a form (`method="POST"`, `action="/calculate-bmi"`) with two fields: weight (kg) and height (m).

![Step 4 – GET / form](screenshots/04-form-get.png)

### POST `/calculate-bmi` – calculation

Reads `weight` and `height` from `req.body`, validates them, calculates BMI and sends back the page with the result.

```js
router.post('/calculate-bmi', (req, res) => {
  const { weight, height } = req.body;

  if (!isValidPositiveNumber(weight) || !isValidPositiveNumber(height)) {
    return res.status(400).send(renderPage({ error: 'Invalid input: ...', weight, height }));
  }

  const bmi = calculateBMI(Number(weight), Number(height));
  const category = getCategory(bmi);
  res.send(renderPage({ result: { bmi: bmi.toFixed(2), category }, weight, height }));
});
```

### Server-side validation

The server checks that both values are **present**, are **finite numbers** and are **strictly greater than 0**
(`utils/bmi.js`). Empty strings, text like `abc`, `0`, negative numbers and `Infinity` are rejected with HTTP status **400**.
This is important because a user can turn off JavaScript or send a request directly (e.g. with Postman / curl),
so the server must not trust the browser.

```js
function isValidPositiveNumber(value) {
  if (value === undefined || value === null || String(value).trim() === '') return false;
  const num = Number(value);
  return Number.isFinite(num) && num > 0;
}
```

![Step 4 – Server-side validation (JavaScript disabled, height = 0, weight empty)](screenshots/10-server-validation.png)

---

## Step 5 – Return the BMI result

Formula: **BMI = weight (kg) / height² (m)**

```js
function calculateBMI(weightKg, heightM) {
  return weightKg / (heightM * heightM);
}

function getCategory(bmi) {
  if (bmi < 18.5) return { name: 'Underweight',   cssClass: 'underweight' };
  if (bmi < 25)   return { name: 'Normal weight', cssClass: 'normal' };
  if (bmi < 30)   return { name: 'Overweight',    cssClass: 'overweight' };
  return            { name: 'Obese',         cssClass: 'obese' };
}
```

| Category      | BMI range         |
|---------------|-------------------|
| Underweight   | BMI < 18.5        |
| Normal weight | 18.5 ≤ BMI < 25   |
| Overweight    | 25 ≤ BMI < 30     |
| Obese         | BMI ≥ 30          |

> Note: the assignment gives the ranges as `< 24.9` and `< 29.9`. With those exact borders a value like 24.95
> would not belong to any category, so I used `< 25` and `< 30` to cover every value without gaps.

The result (BMI rounded to 2 decimals + category) is displayed on the same web page.

### Normal weight (70 kg, 1.75 m → 22.86)
![Result – Normal](screenshots/05-result-normal.png)

### Underweight (50 kg, 1.80 m → 15.43)
![Result – Underweight](screenshots/06-result-underweight.png)

### Overweight (85 kg, 1.75 m → 27.76)
![Result – Overweight](screenshots/07-result-overweight.png)

### Obese (110 kg, 1.70 m → 38.06)
![Result – Obese](screenshots/08-result-obese.png)

---

## Step 6 – Enhanced user interface

**Client-side validation** (`public/script.js`): before the form is sent, the script checks that weight and height are
positive numbers. If not, it stops the submission (`event.preventDefault()`) and shows a red message.
It also warns the user if the height looks like centimeters (e.g. `175` instead of `1.75`).

![Step 6 – Client-side validation message](screenshots/09-client-validation.png)

**CSS styling** (`public/style.css`):
- Card layout centered on the page, styled input fields with focus effect, button with hover effect.
- Color-coded result: **blue** – Underweight, **green** – Normal, **yellow** – Overweight, **red** – Obese.
- A legend with all categories under the form.
- Responsive design with a `@media (max-width: 480px)` rule and the viewport meta tag.

### Mobile view
![Step 6 – Responsive mobile view](screenshots/11-mobile-view.png)

---

## Testing

| Input (weight, height) | Expected               | Result |
|------------------------|------------------------|--------|
| 70, 1.75               | 22.86 – Normal weight  | ✅ |
| 50, 1.80               | 15.43 – Underweight    | ✅ |
| 85, 1.75               | 27.76 – Overweight     | ✅ |
| 110, 1.70              | 38.06 – Obese          | ✅ |
| -5, 1.7                | 400 – error message    | ✅ |
| abc, (empty)           | 400 – error message    | ✅ |
| Infinity, 1.7          | 400 – error message    | ✅ |

---

## Summary

In this assignment I created a Node.js project with Express and built a small web service with two routes:
`GET /` shows the form and `POST /calculate-bmi` processes it. I learned how routing works with `express.Router()`,
why the `express.urlencoded()` middleware is needed to read form data from `req.body`, and how to send HTML responses
with `res.send()` and correct status codes (`200` for success, `400` for invalid input, `404` for unknown routes).

I added validation on both sides: in the browser for a fast, friendly message, and on the server because client-side
checks can be bypassed. I also escaped user input before putting it back into HTML to avoid XSS.
To keep the code clean, I split it into modules: server setup, routes, business logic and the view.
Finally, I styled the page with CSS, added color-coded results and made it responsive for mobile screens.
