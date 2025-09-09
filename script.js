// ==============================
// Toggle mobile menu
// ==============================
function toggleMenu() {
  const navLinks = document.getElementById("nav-links");
  navLinks.classList.toggle("show");
}

// ==============================
// Toggle Dark Mode with localStorage
// ==============================
function toggleDarkMode() {
  const body = document.body;
  const darkBtn = document.querySelector("nav ul li button");

  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    darkBtn.textContent = "☀️";
    localStorage.setItem("theme", "dark"); // save choice
  } else {
    darkBtn.textContent = "🌙";
    localStorage.setItem("theme", "light"); // save choice
  }
}

// ==============================
// Apply saved theme on page load
// ==============================
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const darkBtn = document.querySelector("nav ul li button");
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
     body.classList.remove("dark-mode");
    darkBtn.textContent = "🌙";
  } else {
     body.classList.add("dark-mode");
    darkBtn.textContent = "☀️";
  }
});

// ==============================
// Contact Form Validation
// ==============================
function validateForm() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("⚠️ Please fill in all fields.");
    return false;
  }

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("⚠️ Please enter a valid email address.");
    return false;
  }

  alert("✅ Message sent successfully!");
  return true;
}
