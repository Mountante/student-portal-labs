// Точка входа для JS-логики статического этапа проекта «Личный кабинет студента».
//
// Блок 3 (JavaScript: необходимый минимум): валидация формы логина,
// работа с массивами/объектами данных.
//
// Блок 4 (DOM + события): обработка событий, ручное переключение «страниц»,
// вывод оценок из JS-массива в DOM.

function validateLogin(login, password) {
    if (login === "" || password === "") {
        return "Заполните оба поля";
    }
    if (login === "ivanov" && password === "student123") {
        return "Добро пожаловать!"
    }
    return "Неверный логин или пароль";
}

console.log("=== Валидация логина ===")
console.log(validateLogin("", ""));
console.log(validateLogin("ivanov", "wrong"));
console.log(validateLogin("ivanov", "student123"));

const grades = [
    { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
    { subject: "Базы данных", semester: 3, grade: 4 },
    { subject: "Операционные системы", semester: 2, grade: 4 },
    { subject: "Веб-разработка", semester: 3, grade: 5 },
    { subject: "Алгоритмы", semester: 2, grade: 3 },
]

function getGradesBySemester(grades, semester) {
    return grades.filter(item => item.semester === semester);
}

function getAverageGrade(grades) {
  const sum = grades.reduce((acc, item) => acc + item.grade, 0);
  return sum / grades.length;
}

function getAverageGradeBySemester(grades, semester) {
  const filtered = getGradesBySemester(grades, semester);
  if (filtered.length === 0) return 0;
  return getAverageGrade(filtered);
}

function getBestSubject(grades) {
  return grades.reduce((best, item) =>
    item.grade > best.grade ? item : best
  );
}

console.log("\n=== Оценки ===");
console.log("За 3 семестр:", getGradesBySemester(grades, 3));
console.log("Средний балл (все):", getAverageGrade(grades));
console.log("Средний балл (3 семестр):", getAverageGradeBySemester(grades, 3));
console.log("Лучший предмет:", getBestSubject(grades));

const form = document.querySelector(".login-form");
const message = document.querySelector("#login-message");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const loginInput = document.querySelector("#login");
    const pwdInput = document.querySelector("#pwd");
    const login = loginInput.value;
    const password = pwdInput.value;

    loginInput.classList.remove("input--error");
    pwdInput.classList.remove("input--error");

    if (login === "" || password === "") {
      if (login === "") loginInput.classList.add("input--error");
      if (password === "") pwdInput.classList.add("input--error");
    }

    message.textContent = validateLogin(login, password);

    const isSuccess = login === "ivanov" && password === "student123";
    message.classList.toggle("message--success", isSuccess);
    message.classList.toggle("message--error", !isSuccess);
  });
}

const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("is-active"));
    tabPanels.forEach((p) => p.classList.add("is-hidden"));

    btn.classList.add("is-active");
    document.querySelector(btn.dataset.target).classList.remove("is-hidden");
  });
});

const list = document.querySelector("#grades-list");

if (list && grades) {
  grades.forEach((g) => {
    const item = document.createElement("li");
    item.textContent = `${g.subject} — ${g.grade}`;
    list.appendChild(item);
  });
}