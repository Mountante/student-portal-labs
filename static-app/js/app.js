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
