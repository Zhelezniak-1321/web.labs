from flask import Flask, jsonify, request, send_file
import time  

app = Flask(__name__, static_url_path="/", static_folder="frontend")


class Hotel:
    def __init__(self, id, name, rooms, visitorsPerYear, img):
        self.id = id
        self.name = name
        self.rooms = rooms
        self.visitorsPerYear = visitorsPerYear
        self.img = img


hotels = [
    Hotel(1, "Burj Al Arab", 202, 100000, "pics/1.jpg"),
    Hotel(2, "The Venetian Macao", 3000, 1500000, "pics/2.jpg"),
    Hotel(3, "Marina Bay Sands", 2561, 1300000, "pics/3.jpg"),
    Hotel(4, "Atlantis Paradise Island", 2300, 1200000, "pics/4.jpg"),
    Hotel(5, "The Ritz-Carlton Tokyo", 247, 50000, "pics/5.jpg")
]
next_id = 6


def to_dict(h: Hotel):
    return {
        "id": h.id,
        "name": h.name,
        "rooms": h.rooms,
        "visitorsPerYear": h.visitorsPerYear,
        "img": h.img
    }


@app.route('/')
def index():
    return send_file('frontend/view.html')


@app.route('/hotels', methods=['GET'])
def get_hotels():
    query = request.args.get('s', '').lower().strip()
    sort_param = request.args.get('sort', 'none')

    filtered = [h for h in hotels if query in h.name.lower()] if query else hotels[:]

    if sort_param == 'visitors':
        filtered.sort(key=lambda x: x.visitorsPerYear, reverse=True)
    elif sort_param == 'rooms':
        filtered.sort(key=lambda x: x.rooms, reverse=True)

    return jsonify([to_dict(h) for h in filtered])


@app.route('/hotels', methods=['POST'])
def create_hotel():
    global next_id
    data = request.json
    name = data.get('name')
    rooms = data.get('rooms')
    visitors = data.get('visitorsPerYear', 0)

    if not name or not isinstance(rooms, int) or rooms <= 0:
        return jsonify({"error": "Invalid data"}), 400

    new_hotel = Hotel(next_id, name, rooms, visitors, "pics/default.jpg")
    hotels.append(new_hotel)
    next_id += 1
    return jsonify(to_dict(new_hotel)), 201


@app.route('/hotels/<int:hotel_id>', methods=['PUT'])
def update_hotel(hotel_id):
    data = request.json
    for h in hotels:
        if h.id == hotel_id:
            h.name = data.get('name', h.name)
            h.rooms = data.get('rooms', h.rooms)
            h.visitorsPerYear = data.get('visitorsPerYear', h.visitorsPerYear)
            return jsonify(to_dict(h))
    return jsonify({"error": "Hotel not found"}), 404


@app.route('/hotels/<int:hotel_id>', methods=['DELETE'])
def delete_hotel(hotel_id):
    global hotels
    hotels = [h for h in hotels if h.id != hotel_id]
    return ('ok', 200)


@app.route('/hotels/total', methods=['GET'])
def total_visitors():
    total = sum(h.visitorsPerYear for h in hotels)
    return jsonify({"totalVisitors": total})


@app.route('/log', methods=['GET'])
def log_action():
    """Приймає лог-запити з frontend (JS)"""
    action = request.args.get('action')
    data = dict(request.args)
    data.pop('action', None)
    data.pop('t', None)

    log_entry = f"[{time.strftime('%Y-%m-%d %H:%M:%S')}] ACTION: {action}, DATA: {data}\n"
    print(log_entry.strip())

    with open('log.txt', 'a', encoding='utf-8') as f:
        f.write(log_entry)

    return jsonify({"status": "ok"})


if __name__ == '__main__':
    app.run(debug=True)
