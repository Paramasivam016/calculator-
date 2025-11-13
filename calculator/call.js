// Page Navigation
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const pageName = link.getAttribute("data-page");

    // Remove active class from all links and pages
    navLinks.forEach((l) => l.classList.remove("active"));
    pages.forEach((p) => p.classList.remove("active"));

    // Add active class to clicked link and corresponding page
    link.classList.add("active");
    document.getElementById(`${pageName}-page`).classList.add("active");
  });
});

// Calculator Logic
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
let currentInput = "";

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.getAttribute("data-value");

    if (value === "C") {
      currentInput = "";
      display.value = "";
    } else if (value === "←") {
      currentInput = currentInput.slice(0, -1);
      display.value = currentInput;
    } else if (value === "=") {
      try {
        currentInput = currentInput
          .replace(/π/g, Math.PI)
          .replace(/√/g, "Math.sqrt")
          .replace(/sin\(/g, "Math.sin(")
          .replace(/cos\(/g, "Math.cos(")
          .replace(/tan\(/g, "Math.tan(")
          .replace(/log\(/g, "Math.log10(")
          .replace(/\^2/g, "**2")
          .replace(/\^3/g, "**3");

        let result = eval(currentInput);
        display.value = result;
        currentInput = result.toString();
      } catch {
        display.value = "Error";
      }
    } else {
      currentInput += value;
      display.value = currentInput;
    }
  });
});

// Keyboard support
document.addEventListener("keydown", (e) => {
  const key = e.key;
  if (!isNaN(key) || "+-*/.%".includes(key)) {
    currentInput += key;
    display.value = currentInput;
  } else if (key === "Enter") {
    try {
      let result = eval(currentInput);
      display.value = result;
      currentInput = result.toString();
    } catch {
      display.value = "Error";
    }
  } else if (key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
  } else if (key === "Escape") {
    currentInput = "";
    display.value = "";
  }
});

// Currency Converter Logic
const convertBtn = document.getElementById("convertBtn");
const amount = document.getElementById("amount");
const from = document.getElementById("from");
const to = document.getElementById("to");
const result = document.getElementById("result");
const swapBtn = document.getElementById("swapBtn");

// Static exchange rates (for demo; replace with API for live data)
const rates = {
  USD: { INR: 84.2, EUR: 0.91, GBP: 0.77, JPY: 151.3, USD: 1 },
  INR: { USD: 0.012, EUR: 0.011, GBP: 0.009, JPY: 1.79, INR: 1 },
  EUR: { USD: 1.1, INR: 92.3, GBP: 0.85, JPY: 166.9, EUR: 1 },
  GBP: { USD: 1.3, INR: 108.5, EUR: 1.18, JPY: 196.4, GBP: 1 },
  JPY: { USD: 0.0066, INR: 0.56, EUR: 0.006, GBP: 0.005, JPY: 1 },
};

convertBtn.addEventListener("click", () => {
  const amt = parseFloat(amount.value);
  if (isNaN(amt) || amt === "") {
    result.textContent = "Please enter a valid amount!";
    result.classList.remove("show");
    return;
  }

  const rate = rates[from.value][to.value];
  const converted = (amt * rate).toFixed(2);
  result.textContent = `${amt} ${from.value} = ${converted} ${to.value}`;
  result.classList.add("show");
});

// Swap currencies
swapBtn.addEventListener("click", () => {
  const temp = from.value;
  from.value = to.value;
  to.value = temp;
});

// Convert on Enter key
amount.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    convertBtn.click();
  }
});