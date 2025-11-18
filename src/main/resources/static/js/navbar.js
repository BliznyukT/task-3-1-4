document.addEventListener("DOMContentLoaded", async () => {
    await loadNavbarUser();
});

async function loadNavbarUser() {
    try {
        const res = await fetch("/api/user", { credentials: "include" });
        if (!res.ok) {
            console.error("Ошибка загрузки пользователя:", res.status);
            return;
        }

        const user = await res.json();

        // подставляем email
        const emailEl = document.getElementById("nav-email");
        if (emailEl) emailEl.textContent = user.email;

        // подставляем роли
        const rolesEl = document.getElementById("nav-roles");
        if (rolesEl) {
            // user.roleCorrectNames должен быть массивом или строкой с ролями
            // если массив, соединяем через запятую
            if (Array.isArray(user.roleCorrectNames)) {
                rolesEl.textContent = user.roleCorrectNames.join(", ");
            } else {
                rolesEl.textContent = user.roleCorrectNames;
            }
        }

    } catch (err) {
        console.error("Navbar user load error:", err);
    }

    // обновляет navbar email и роли
    window.updateNavbar = function(user) {
        const emailEl = document.getElementById("nav-email");
        if (emailEl) emailEl.textContent = user.email;

        const rolesEl = document.getElementById("nav-roles");
        if (rolesEl) {
            if (Array.isArray(user.roleCorrectNames)) {
                rolesEl.textContent = user.roleCorrectNames.join(", ");
            } else {
                rolesEl.textContent = user.roleCorrectNames;
            }
        }
    }
}