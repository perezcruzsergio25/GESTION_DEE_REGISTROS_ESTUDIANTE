document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("studentForm");
    const tableBody = document.querySelector("#studentTable tbody");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const age = document.getElementById("age").value;
        const career = document.getElementById("career").value;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${name}</td>
            <td>${age}</td>
            <td>${career}</td>
            <td><button class="deleteBtn">Eliminar</button></td>
        `;

        tableBody.appendChild(row);

        form.reset();
    });

    tableBody.addEventListener("click", (event) => {
        if (event.target.classList.contains("deleteBtn")) {
            event.target.closest("tr").remove();
        }
    });
});
