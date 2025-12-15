// Оновлення року у футері
function updateYear() {
  const yearElement = document.getElementById("currentYear");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

// Валідація форми
function setupForm() {
  const form = document.getElementById("messageForm");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameInput = document.getElementById("nameInput");
    const emailInput = document.getElementById("emailInput");
    const messageInput = document.getElementById("messageInput");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (name === ""⠞⠺⠞⠺⠵⠵⠟⠞⠵⠺⠵⠵⠵⠵⠺⠵message === "") {
      alert("Please fill in all fields.");
      return;
    }

    alert("Form submitted successfully!");
  });
}

// Мобільне меню
function setupNav() {
  const toggle = document.querySelector(".nav__toggle");
  const navList = document.querySelector(".nav ul");

  if (!toggle || !navList) return;

  toggle.addEventListener("click", function () {
    navList.classList.toggle("open");
  });
}

// Запуск після завантаження сторінки
document.addEventListener("DOMContentLoaded", function () {
  updateYear();
  setupForm();
  setupNav();
});