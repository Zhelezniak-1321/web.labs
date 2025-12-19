class Hotel {
    constructor(name, rooms, visitorsPerYear, img) {
        this.name = name;
        this.rooms = rooms;
        this.visitorsPerYear = visitorsPerYear;
        this.img = img;
    }
}

const hotels = [
    new Hotel("Burj Al Arab", 202, 100000, "pics/1.jpg"),
    new Hotel("The Venetian Macao", 3000, 1500000, "pics/2.jpg"),
    new Hotel("Marina Bay Sands", 2561, 1300000, "pics/3.jpg"),
    new Hotel("Atlantis Paradise Island", 2300, 1200000, "pics/4.jpg"),
    new Hotel("The Ritz-Carlton Tokyo", 247, 50000, "pics/5.jpg")
];

let filteredHotels = [...hotels];

// ✅ оновлена функція запиту
function sendRequest(action, data = {}) {
    const params = new URLSearchParams({
        action,
        ...Object.fromEntries(Object.entries(data).map(([k, v]) => [k, String(v)])),
        t: Date.now()
    });
    fetch(`/log?${params.toString()}`)
        .catch(err => console.error('Request error:', err));
}
// ------------------------------------------------

function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    sendRequest('showSection', { section: sectionId });

    if (sectionId === 'view') displayHotels(filteredHotels);
    if (sectionId === 'edit') populateSelect();
}

function displayHotels(arr) {
    const container = document.getElementById('hotelCards');
    container.innerHTML = '';
    arr.forEach(h => {
        container.insertAdjacentHTML('beforeend', `
            <div class="card">
                <img src="${h.img}" alt="${h.name}" onerror="this.src='pics/default.jpg'">
                <div class="card-body">
                    <h3>${h.name}</h3>
                    <p>Rooms: ${h.rooms}</p>
                    <p>Visitors/Year: ${h.visitorsPerYear.toLocaleString()}</p>
                </div>
            </div>
        `);
    });
}

function sortByVisitors() {
    filteredHotels.sort((a, b) => b.visitorsPerYear - a.visitorsPerYear);
    displayHotels(filteredHotels);
    sendRequest('sortByVisitors');
}

function sortByRooms() {
    filteredHotels.sort((a, b) => b.rooms - a.rooms);
    displayHotels(filteredHotels);
    sendRequest('sortByRooms');
}

function searchHotel() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    sendRequest('searchHotel', { query });

    if (!query) {
        filteredHotels = [...hotels];
        displayHotels(filteredHotels);
        return;
    }

    filteredHotels = hotels.filter(hotel => {
        const nameLower = hotel.name.toLowerCase();
        const words = query.split(/\s+/);
        return words.every(word => nameLower.includes(word));
    });

    displayHotels(filteredHotels);
}

function totalVisitors() {
    const total = filteredHotels.reduce((sum, h) => sum + h.visitorsPerYear, 0);
    document.getElementById('totalDisplay').textContent =
        `Total visitors per year: ${total.toLocaleString()}`;
    sendRequest('totalVisitors', { total });
}

document.getElementById('createForm').addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const rooms = parseInt(document.getElementById('rooms').value);
    const visitors = parseInt(document.getElementById('visitors').value);

    if (!name || isNaN(rooms) || rooms <= 0 || isNaN(visitors) || visitors < 0) {
        alert("Please enter valid data!");
        return;
    }

    const newHotel = new Hotel(name, rooms, visitors, "pics/default.jpg");
    hotels.push(newHotel);
    filteredHotels = [...hotels];
    displayHotels(filteredHotels);
    this.reset();
    alert(`Hotel "${name}" created successfully!`);

    sendRequest('createHotel', newHotel);
});

const hotelSelect = document.getElementById('hotelSelect');
const editForm = document.getElementById('editForm');
let currentHotel = null;

function populateSelect() {
    hotelSelect.innerHTML = '<option value="">Select Hotel</option>';
    hotels.forEach((h, i) => {
        hotelSelect.insertAdjacentHTML('beforeend', `<option value="${i}">${h.name}</option>`);
    });
    editForm.style.display = 'none';
    sendRequest('populateSelect');
}

hotelSelect.addEventListener('change', () => {
    const index = hotelSelect.value;
    if (index === "") {
        editForm.style.display = 'none';
        return;
    }
    currentHotel = hotels[index];
    editForm.style.display = 'block';
    document.getElementById('editName').value = currentHotel.name;
    document.getElementById('editRooms').value = currentHotel.rooms;
    document.getElementById('editVisitors').value = currentHotel.visitorsPerYear;

    sendRequest('selectHotel', { name: currentHotel.name });
});

editForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('editName').value.trim();
    const rooms = parseInt(document.getElementById('editRooms').value);
    const visitors = parseInt(document.getElementById('editVisitors').value);

    if (!name || isNaN(rooms) || rooms <= 0 || isNaN(visitors) || visitors < 0) {
        alert("Please enter valid data!");
        return;
    }

    currentHotel.name = name;
    currentHotel.rooms = rooms;
    currentHotel.visitorsPerYear = visitors;
    populateSelect();
    displayHotels(filteredHotels);
    alert('Hotel updated successfully!');

    sendRequest('editHotel', currentHotel);
});

displayHotels(filteredHotels);

// ---- autocomplete ----
const searchInput = document.getElementById('searchInput');
const autocompleteContainer = document.createElement('div');
autocompleteContainer.style.position = 'absolute';
autocompleteContainer.style.background = '#fff';
autocompleteContainer.style.border = '1px solid #ccc';
autocompleteContainer.style.borderTop = 'none';
autocompleteContainer.style.maxHeight = '150px';
autocompleteContainer.style.overflowY = 'auto';
autocompleteContainer.style.width = '100%';
autocompleteContainer.style.zIndex = '1000';
autocompleteContainer.style.top = searchInput.offsetHeight + 'px';
autocompleteContainer.style.left = '0';
autocompleteContainer.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
autocompleteContainer.style.borderRadius = '0 0 6px 6px';
searchInput.parentNode.style.position = 'relative';
searchInput.parentNode.appendChild(autocompleteContainer);

searchInput.addEventListener('input', function() {
    const value = this.value.toLowerCase().trim();
    autocompleteContainer.innerHTML = '';

    if (!value) {
        filteredHotels = [...hotels];
        displayHotels(filteredHotels);
        return;
    }

    const suggestions = hotels.filter(hotel => {
        const words = value.split(/\s+/);
        return words.every(word => hotel.name.toLowerCase().includes(word));
    });

    suggestions.forEach(h => {
        const div = document.createElement('div');
        div.textContent = h.name;
        div.style.padding = '5px 10px';
        div.style.cursor = 'pointer';
        div.addEventListener('mouseover', () => div.style.background = '#f0f0f0');
        div.addEventListener('mouseout', () => div.style.background = '#fff');
        div.addEventListener('click', () => {
            searchInput.value = h.name;
            autocompleteContainer.innerHTML = '';
            filteredHotels = [h];
            displayHotels(filteredHotels);
            sendRequest('autocompleteSelect', { name: h.name });
        });
        autocompleteContainer.appendChild(div);
    });

    if (suggestions.length === 0) {
        const div = document.createElement('div');
        div.textContent = 'No results';
        div.style.padding = '5px 10px';
        autocompleteContainer.appendChild(div);
    }

    filteredHotels = suggestions;
    displayHotels(filteredHotels);
    sendRequest('autocompleteSearch', { query: value });
});

document.addEventListener('click', e => {
    if (e.target !== searchInput) autocompleteContainer.innerHTML = '';
});
