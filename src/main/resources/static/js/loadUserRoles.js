document.addEventListener("DOMContentLoaded", () => {

    loadUsers();
    loadRoles();

    const form = document.getElementById("create-user-form");
    form.addEventListener("submit", createUser);
});

function loadUsers() {
    fetch("/api/admin/users", {credentials: 'include'})
        .then(r => {
            if (!r.ok) throw new Error("Ошибка: " + r.status);
            return r.json();
        })
        .then(users => {
            const tbody = document.getElementById("users-table-body");
            tbody.innerHTML = "";

            console.log(users) //не забыть убрать потом

            users.forEach(u => {
                const roles = u.roles.map(r => r.name.replace("ROLE_", "")).join(", ");
                tbody.innerHTML += `
                    <tr id="user-row-${u.id}">
                        <td>${u.id}</td>
                        <td>${u.name}</td>
                        <td>${u.lastName}</td>
                        <td>${u.age}</td>
                        <td>${u.email}</td>
                        <td>${roles}</td>
                        
                            <td>
                                <button class="btn btn-sm btn-info me-2"
                                    data-user-id="${u.id}"
                                    data-name="${u.name}"
                                    data-lastname="${u.lastName}"
                                    data-email="${u.email}"
                                    data-age="${u.age}"
                                    data-roles="${u.roles.map(r => r.id).join(',')}"
                                    onclick="openEditModal(this)">
                                    Edit
                                </button>
                            </td>

                             <td>
                                <button class="btn btn-sm btn-danger"
                                    data-user-id="${u.id}"
                                    data-name="${u.name}"
                                    data-lastname="${u.lastName}"
                                    data-email="${u.email}"
                                    data-age="${u.age}"
                                    data-roles="${u.roles.map(r => r.id).join(',')}"
                                    onclick="openDeleteModal(this)">
                                    Remove
                                </button>
                            </td>
                        </tr>
                    </>
                `;
            });
        });
}

function loadRoles() {
    fetch("/api/admin/roles", {credentials: 'include'})
        .then(r => {
            if (!r.ok) throw new Error("Ошибка ролей: " + r.status);
            return r.json();
        })
        .then(roles => {
            const select = document.getElementById("roles-select");
            select.innerHTML = "";
            roles.forEach(role => {
                select.innerHTML += `<option value="${role.id}">${role.name}</option>`;
            });
        });
}