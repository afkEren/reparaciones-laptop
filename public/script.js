let clients = JSON.parse(localStorage.getItem("clients")) || [];

function sendRequest() {
    const name = document.getElementById("name").value;
    const problem = document.getElementById("problem").value;

    if (!name || !problem) {
        showNotification("Completa los datos");
        return;
    }

    const client = {
        name,
        problem,
        status: "pendiente"
    };

    clients.push(client);
    localStorage.setItem("clients", JSON.stringify(clients));

    renderClients();

    const message = `Hola, soy ${name}. Tengo este problema: ${problem}`;
    const phone = "502XXXXXXXX";
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`);

    document.getElementById("name").value = "";
    document.getElementById("problem").value = "";

    showNotification("Cliente agregado 🚀");
}

function renderClients(filtered = clients) {
    const table = document.getElementById("clientTable");
    table.innerHTML = "";

    filtered.forEach((client, index) => {
        table.innerHTML += `
            <tr>
                <td>${client.name}</td>
                <td>${client.problem}</td>
                <td>
                    <span class="status ${client.status}" onclick="changeStatus(${index})">
                        ${client.status}
                    </span>
                </td>
                <td>
                    <button onclick="deleteClient(${index})">❌</button>
                </td>
            </tr>
        `;
    });
}

function changeStatus(index) {
    const states = ["pendiente", "proceso", "listo"];
    let current = states.indexOf(clients[index].status);
    clients[index].status = states[(current + 1) % states.length];

    localStorage.setItem("clients", JSON.stringify(clients));
    renderClients();
}

function deleteClient(index) {
    clients.splice(index, 1);
    localStorage.setItem("clients", JSON.stringify(clients));
    renderClients();
    showNotification("Cliente eliminado");
}

function searchClient() {
    const value = document.getElementById("search").value.toLowerCase();
    const filtered = clients.filter(c => c.name.toLowerCase().includes(value));
    renderClients(filtered);
}

function showNotification(text) {
    let notif = document.querySelector(".notification");

    if (!notif) {
        notif = document.createElement("div");
        notif.className = "notification";
        document.body.appendChild(notif);
    }

    notif.textContent = text;
    notif.style.display = "block";

    setTimeout(() => {
        notif.style.display = "none";
    }, 2000);
}

// iniciar
renderClients();
