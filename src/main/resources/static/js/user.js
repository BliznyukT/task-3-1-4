
// js код выполняется после загрузки страницы
document.addEventListener("DOMContentLoaded", loadUserData);

async function loadUserData() {
    try {
        const response = await fetch("api/user");   // GET /user → JSON
        if (!response.ok) {
            throw new Error("Ошибка загрузки: " + response.status);
        }

        const user = await response.json(); // преобразуем JSON в объект JS

        // заполняется таблица, данные берутся из json, который вернул метод REST контроллера
        document.getElementById("u-id").textContent = user.id;
        document.getElementById("u-name").textContent = user.name;
        document.getElementById("u-last").textContent = user.lastName;
        document.getElementById("u-age").textContent = user.age;
        document.getElementById("u-email").textContent = user.email;
        document.getElementById("u-roles").textContent = user.roleCorrectNames;

        document.getElementById("nav-email").textContent = user.email;
        document.getElementById("nav-roles").textContent = user.roleCorrectNames;

        // раньше проверял это через сам thymeleaf (sec:authorize="hasRole('ROLE_ADMIN')), чтобы
        // отображать/не отображать кнопку с переходом в админку, теперь это переехало в js
        if (user.roleCorrectNames.includes("ADMIN")) {
            document.getElementById("admin-link").classList.remove("d-none");
        }

    } catch (error) {
        console.error("Ошибка:", error);
    }
}