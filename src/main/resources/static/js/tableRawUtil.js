// HTML одной строки таблицы
function createUserRowHTML(user) {
    const roles = user.roles.map(r => r.name.replace("ROLE_", "")).join(", ");

    return `
        <tr id="user-row-${user.id}">
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.lastName}</td>
            <td>${user.age}</td>
            <td>${user.email}</td>
            <td>${roles}</td>
            <td>
                <button class="btn btn-sm btn-info me-2"
                        data-user-id="${user.id}"
                        data-name="${user.name}"
                        data-lastname="${user.lastName}"
                        data-email="${user.email}"
                        data-age="${user.age}"
                        data-roles="${user.roles.map(r => r.id).join(',')}"
                        onclick="openEditModal(this)">
                    Edit
                </button>
            </td>
            <td>
                <button class="btn btn-sm btn-danger"
                        data-user-id="${user.id}"
                        data-name="${user.name}"
                        data-lastname="${user.lastName}"
                        data-email="${user.email}"
                        data-age="${user.age}"
                        data-roles="${user.roles.map(r => r.id).join(',')}"
                        onclick="openDeleteModal(this)">
                    Remove
                </button>
            </td>
        </tr>
    `;
}

//Добавляет новую строку в таблицу
function appendUserRow(user) {
    document
        .getElementById("users-table-body")
        .insertAdjacentHTML("beforeend", createUserRowHTML(user));
}

// Обновляет существующую строку (без перезагрузки всей таблицы!)
function updateUserRow(user) {
    const row = document.getElementById(`user-row-${user.id}`);
    if (!row) return;

    row.outerHTML = createUserRowHTML(user);
}

// Удаляет строку из таблицы
function removeUserRow(id) {
    const row = document.getElementById(`user-row-${id}`);
    if (row) row.remove();
}