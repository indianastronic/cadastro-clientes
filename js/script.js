const getLocalStorage = () => JSON.parse(localStorage.getItem('db_client')) ?? [];

const setLocalStorage = (dbClient) => localStorage.setItem("db_client", JSON.stringify(dbClient));

const saveClient = () => {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const telefone = document.getElementById('telefone').value;

    
    if (name === "" || email === "") {
        alert("Preencha os campos obrigatórios!");
        return;
    }

    const client = { nome: name, email: email, telefone: telefone };
    const index = document.getElementById('name').dataset.index;

    if (index === "new") {
        
        const dbClient = getLocalStorage();
        dbClient.push(client);
        setLocalStorage(dbClient);
    } else {
        
        updateClient(index, client);
    }

    updateTable();
    clearFields();
};

const updateClient = (index, client) => {
    const dbClient = getLocalStorage();
    dbClient[index] = client;
    setLocalStorage(dbClient);
};

const deleteClient = (index) => {
    const dbClient = getLocalStorage();
    const response = confirm(`Deseja realmente excluir o cliente ${dbClient[index].nome}?`);
    if (response) {
        dbClient.splice(index, 1);
        setLocalStorage(dbClient);
        updateTable();
    }
};


const clearFields = () => {
    const fields = document.querySelectorAll('input:not([type="button"])');
    fields.forEach(field => field.value = "");
    document.getElementById('name').dataset.index = "new";
};

const fillFields = (client, index) => {
    document.getElementById('name').value = client.nome;
    document.getElementById('email').value = client.email;
    document.getElementById('telefone').value = client.telefone;
    document.getElementById('name').dataset.index = index;
};

const editClient = (index) => {
    const client = getLocalStorage()[index];
    fillFields(client, index);
};

const updateTable = () => {
    const dbClient = getLocalStorage();
    const tableBody = document.querySelector('#tableBody');
    tableBody.innerHTML = ""; 

    dbClient.forEach((client, index) => {
        const newRow = document.createElement('tr');
        newRow.innerHTML = `
            <td>${client.nome}</td>
            <td>${client.email}</td>
            <td>${client.telefone}</td>
            <td>
                <button type="button" onclick="editClient(${index})">Editar</button>
                <button type="button" onclick="deleteClient(${index})">Excluir</button>
            </td>
        `;
        tableBody.appendChild(newRow);
    });
};

document.getElementById('btnSalvar').addEventListener('click', saveClient);

updateTable();