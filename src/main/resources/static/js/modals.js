let editModal, deleteModal;

document.addEventListener("DOMContentLoaded", () => {
    // Создаем экземпляры модалок после того как они есть в DOM
    editModal = new bootstrap.Modal(document.getElementById('editUserModal'));
    deleteModal = new bootstrap.Modal(document.getElementById('deleteUserModal'));
});

function openEditModal(button) {
    const id = button.getAttribute("data-user-id");
    const name = button.getAttribute("data-name");
    const lastName = button.getAttribute("data-lastname");
    const email = button.getAttribute("data-email");
    const age = button.getAttribute("data-age");
    const roles = button.getAttribute("data-roles");
    const roleIds = roles ? roles.split(',') : [];

    document.getElementById("edit-id").value = id;
    document.getElementById("edit-name").value = name;
    document.getElementById("edit-lastName").value = lastName;
    document.getElementById("edit-email").value = email;
    document.getElementById("edit-age").value = age;
    document.getElementById("edit-password").value = '';

    const select = document.getElementById("edit-roles");
    for (let i = 0; i < select.options.length; i++) {
        select.options[i].selected = roleIds.includes(select.options[i].value);
    }

    editModal.show();
}

function openDeleteModal(button) {
    const id = button.getAttribute("data-user-id");
    const name = button.getAttribute("data-name");
    const lastName = button.getAttribute("data-lastname");
    const email = button.getAttribute("data-email");
    const age = button.getAttribute("data-age");
    const roles = button.getAttribute("data-roles");
    const roleIds = roles ? roles.split(',') : [];

    document.getElementById("delete-id").value = id;
    document.getElementById("delete-name").value = name;
    document.getElementById("delete-lastName").value = lastName;
    document.getElementById("delete-email").value = email;
    document.getElementById("delete-age").value = age;

    const select = document.getElementById("delete-roles");
    for (let i = 0; i < select.options.length; i++) {
        select.options[i].selected = roleIds.includes(select.options[i].value);
    }

    deleteModal.show();
}
