let contacts = [];

// Show empty list on load
displayContacts(contacts);

// Display contacts
function displayContacts(data) {
    const list = document.getElementById("contactList");
    list.innerHTML = "";

    data.forEach(contact => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${contact.name} - ${contact.phone}
            <button onclick="editContact(${contact.id})">Edit</button>
            <button onclick="deleteContact(${contact.id})">Delete</button>
        `;

        list.appendChild(li);
    });
}

// Add contact
function addContact() {
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;

    if (name === "" || phone === "") {
        alert("Please fill all fields");
        return;
    }

    const newContact = {
        id: Date.now(),
        name: name,
        phone: phone
    };

    contacts.push(newContact);
    displayContacts(contacts);

    // Clear inputs
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
}

// Delete contact
function deleteContact(id) {
    contacts = contacts.filter(contact => contact.id !== id);
    displayContacts(contacts);
}

// Edit contact
function editContact(id) {
    const contact = contacts.find(c => c.id === id);

    const newName = prompt("Enter new name:", contact.name);
    const newPhone = prompt("Enter new phone:", contact.phone);

    if (newName && newPhone) {
        contact.name = newName;
        contact.phone = newPhone;
        displayContacts(contacts);
    }
}

// Search contact
function searchContact() {
    const search = document.getElementById("search").value.toLowerCase();

    const filtered = contacts.filter(contact =>
        contact.name.toLowerCase().includes(search) ||
        contact.phone.includes(search)
    );

    displayContacts(filtered);
}