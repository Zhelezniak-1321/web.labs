const API_URL = "http://localhost:5000/hotels";

// Показ секцій
function showSection(id) {
    document.querySelectorAll(".section").forEach(sec => sec.classList.remove("active"));
    document.getElementById(id).classList.add("active");

    if (id === "view") loadHotels();
    if (id === "edit") loadHotelSelect();
}

// Повідомлення для користувача
function showMessage(text, type = "success") {
    const msg = document.createElement("div");
    msg.textContent = text;
    msg.style.padding = "10px";
    msg.style.marginBottom = "10px";
    msg.style.borderRadius = "6px";
    msg.style.textAlign = "center";
    msg.style.color = type === "success" ? "#fff" : "#fff";
    msg.style.backgroundColor = type === "success" ? "#4CAF50" : "#f44336";
    document.querySelector("body").prepend(msg);
    setTimeout(() => msg.remove(), 3000);
}

// Завантаження готелів
async function loadHotels() {
    try {
        const res = await fetch(API_URL);
        const hotels = await res.json();
        renderHotels(hotels);
    } catch (err) {
        showMessage("Помилка завантаження готелів", "error");
    }
}

// Додавання готелю
async function addHotel(hotel) {
    try {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(hotel)
        });
        if (res.ok) {
            showMessage("Готель створено успішно!");
            loadHotels();
        } else {
            showMessage("Помилка створення готелю", "error");
        }
    } catch (err) {
        showMessage("Помилка з'єднання з сервером", "error");
    }
}

// Оновлення готелю
async function updateHotel(id, updatedData) {
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedData)
        });
        if (res.ok) {
            showMessage("Готель оновлено успішно!");
            loadHotels();
            loadHotelSelect();
        } else {
            showMessage("Помилка оновлення готелю", "error");
        }
    } catch (err) {
        showMessage("Помилка з'єднання з сервером", "error");
    }
}

// Видалення готелю
async function deleteHotel(id) {
    try {
        const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        if (res.ok) {
            showMessage("Готель видалено!");
            loadHotels();
            loadHotelSelect();
        } else {
            showMessage("Помилка видалення", "error");
        }
    } catch (err) {
        showMessage("Помилка з'єднання з сервером", "error");
    }
}

// Відображення готелів
function renderHotels(hotels) {
    const container = document.getElementById("hotelCards");
    container.innerHTML = "";
    hotels.forEach(hotel => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="https://source.unsplash.com/400x300/?hotel,${encodeURIComponent(hotel.name)}" alt="${hotel.name}">
            <div class="card-body">
                <h3>${hotel.name}</h3>
                <p>Rooms: ${hotel.rooms}</p>
                <p>Visitors: ${hotel.visitors}</p>
                <button onclick="deleteHotel(${hotel.id})">Delete</button>
            </div>
        `;
        container.appendChild(card);
    });
    document.getElementById("totalDisplay").textContent = "";
}

// Пошук (запит до сервера)
async function searchHotel() {
    const query = document.getElementById("searchInput").value.trim();
    if (!query) return loadHotels();
    try {
        const res = await fetch(`${API_URL}?search=${encodeURIComponent(query)}`);
        const hotels = await res.json();
        renderHotels(hotels);
    } catch {
        showMessage("Помилка пошуку", "error");
    }
}

// Сортування за відвідувачами
async function sortByVisitors() {
    try {
        const res = await fetch(`${API_URL}?sort=visitors`);
        const hotels = await res.json();
        renderHotels(hotels);
    } catch {
        showMessage("Помилка сортування", "error");
    }
}

// Сортування за кількістю кімнат
async function sortByRooms() {
    try {
        const res = await fetch(`${API_URL}?sort=rooms`);
        const hotels = await res.json();
        renderHotels(hotels);
    } catch {
        showMessage("Помилка сортування", "error");
    }
}

// Підрахунок відвідувачів
async function totalVisitors() {
    try {
        const res = await fetch(API_URL);
        const hotels = await res.json();
        const total = hotels.reduce((acc, h) => acc + h.visitors, 0);
        document.getElementById("totalDisplay").textContent = `Total visitors: ${total}`;
    } catch {
        showMessage("Помилка розрахунку відвідувачів", "error");
    }
}

// Створення (форма)
document.getElementById("createForm").addEventListener("submit", e => {
    e.preventDefault();
    const newHotel = {
        name: document.getElementById("name").value,
        rooms: parseInt(document.getElementById("rooms").value),
        visitors: parseInt(document.getElementById("visitors").value)
    };
    addHotel(newHotel);
    e.target.reset();
});

// Завантаження списку готелів у select
async function loadHotelSelect() {
    try {
        const res = await fetch(API_URL);
        const hotels = await res.json();
        const select = document.getElementById("hotelSelect");
        select.innerHTML = `<option value="">Select Hotel</option>`;
        hotels.forEach(hotel => {
            const opt = document.createElement("option");
            opt.value = hotel.id;
            opt.textContent = hotel.name;
            select.appendChild(opt);
        });
    } catch {
        showMessage("Помилка завантаження списку", "error");
    }
}

// Відображення даних у формі редагування
document.getElementById("hotelSelect").addEventListener("change", async function() {
    const id = this.value;
    if (!id) {
        document.getElementById("editForm").style.display = "none";
        return;
    }
    try {
        const res = await fetch(`${API_URL}/${id}`);
        const hotel = await res.json();
        document.getElementById("editName").value = hotel.name;
        document.getElementById("editRooms").value = hotel.rooms;
        document.getElementById("editVisitors").value = hotel.visitors;
        document.getElementById("editForm").style.display = "flex";
    } catch {
        showMessage("Помилка завантаження готелю", "error");
    }
});

// Збереження змін
document.getElementById("editForm").addEventListener("submit", e => {
    e.preventDefault();
    const id = document.getElementById("hotelSelect").value;
    const updatedHotel = {
        name: document.getElementById("editName").value,
        rooms: parseInt(document.getElementById("editRooms").value),
        visitors: parseInt(document.getElementById("editVisitors").value)
    };
    updateHotel(id, updatedHotel);
    e.target.reset();
});

// Автозапуск
document.addEventListener("DOMContentLoaded", loadHotels);
