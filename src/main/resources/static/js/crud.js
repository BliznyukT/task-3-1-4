document.addEventListener("DOMContentLoaded", () => {

    // Создание пользователя
    const createForm = document.getElementById("create-user-form");
    if (createForm) createForm.addEventListener("submit", createUser);

    // Редактирование пользователя
    const editForm = document.getElementById("edit-user-form");
    if (editForm) editForm.addEventListener("submit", updateUser);

    // Удаление пользователя
    const deleteForm = document.getElementById("delete-user-form");
    if (deleteForm) deleteForm.addEventListener("submit", deleteUser);
});

// CREATE
function createUser(event) {
    event.preventDefault();

    const csrfToken = document.querySelector('input[name="_csrf"]').value;

    const selectedRoles = Array.from(document.getElementById("roles-select").selectedOptions)
        .map(opt => ({id: Number(opt.value)}));

    const newUser = {
        name: document.getElementById("name").value,
        lastName: document.getElementById("lastName").value,
        email: document.getElementById("email").value,
        age: Number(document.getElementById("age").value),
        password: document.getElementById("password").value,
        roles: selectedRoles
    };

    universalFetchWithCsrf(`/api/admin/users`, {
        method: "POST",
        body: JSON.stringify(newUser)
    })

        .then(r => r.json())
        .then(createdUser => {
            appendUserRow(createdUser);
            document.getElementById("create-user-form").reset();
            document.getElementById("users-tab").click();
        });
}

// UPDATE
function updateUser(event) {
    event.preventDefault();

    const id = document.getElementById("edit-id").value;
    const csrfToken = document.querySelector('input[name="_csrf"]').value;

    const selectedRoles = Array.from(document.getElementById("edit-roles").selectedOptions)
        .map(o => ({id: Number(o.value)}));

    const user = {
        id: Number(id),
        name: document.getElementById("edit-name").value,
        lastName: document.getElementById("edit-lastName").value,
        age: Number(document.getElementById("edit-age").value),
        email: document.getElementById("edit-email").value,
        password: document.getElementById("edit-password").value,
        roles: selectedRoles
    };

    universalFetchWithCsrf(`/api/admin/update`, {
        method: "POST",
        body: JSON.stringify(user)
    })

        .then(async r => {
            if (r.status === 401) {
                window.location.href = "/auth/login?logout";
                return;
            }
            const updatedUser = await r.json();
            updateUserRow(updatedUser)

            // обновляю navbar без запроса к БД
            const navEmail = document.getElementById("nav-email")?.textContent;
            if (navEmail && navEmail === updatedUser.email) {
                window.updateNavbar(updatedUser);
            }

            bootstrap.Modal.getInstance(document.getElementById("editUserModal")).hide();
        });
}

// DELETE
function deleteUser(event) {
    event.preventDefault();

    const id = document.getElementById("delete-id").value;
    const csrfToken = document.querySelector('input[name="_csrf"]').value;

    universalFetchWithCsrf(`/api/admin/delete?id=${id}`, {
        method: "POST",
    })

        .then(() => {
            removeUserRow(id);
            bootstrap.Modal.getInstance(document.getElementById("deleteUserModal")).hide();
        });
}

function universalFetchWithCsrf(url, options = {}) {
    const token = document.querySelector('meta[name="_csrf"]').content;
    const header = document.querySelector('meta[name="_csrf_header"]').content;

    options.credentials = 'include';
    options.headers = {
        ...options.headers,
        [header]: token,
        "Content-Type": "application/json"
    };
    return fetch(url, options);
}