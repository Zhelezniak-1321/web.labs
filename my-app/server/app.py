from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

products = [
    { 
        "id": 1, 
        "name": "Laptop", 
        "price": 28999, 
        "category": "Electronics", 
        "image": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600", 
        "desc": "Потужний ноутбук для роботи та навчання" 
    },
    { 
        "id": 2, 
        "name": "Mouse", 
        "price": 599, 
        "category": "Electronics", 
        "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600", 
        "desc": "Зручна бездротова мишка" 
    },
    { 
        "id": 3, 
        "name": "Keyboard", 
        "price": 1299, 
        "category": "Electronics", 
        "image": "https://images.unsplash.com/photo-1587829741301-dc798b91a603?w=600", 
        "desc": "Механічна клавіатура з підсвіткою" 
    },
    { 
        "id": 4, 
        "name": "Headphones", 
        "price": 1999, 
        "category": "Accessories", 
        "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600", 
        "desc": "Навушники з шумоізоляцією" 
    },
    { 
        "id": 5, 
        "name": "Charger", 
        "price": 499, 
        "category": "Accessories", 
        "image": "https://images.unsplash.com/photo-1610499778275-c085038c62c9?w=600", 
        "desc": "Швидка зарядка USB-C" 
    },
]

@app.route('/')
def home():
    return "Backend server is running!"

@app.route('/products', methods=['GET'])
def get_products():
    category = request.args.get('category')
    min_price = request.args.get('minPrice')
    max_price = request.args.get('maxPrice')
    search = request.args.get('search')

    filtered_products = products

    if category and category != 'All':
        filtered_products = [p for p in filtered_products if p['category'] == category]

    if min_price:
        filtered_products = [p for p in filtered_products if p['price'] >= float(min_price)]
    
    if max_price:
        filtered_products = [p for p in filtered_products if p['price'] <= float(max_price)]
    
    if search:
        filtered_products = [p for p in filtered_products if search.lower() in p['name'].lower()]

    return jsonify(filtered_products)

@app.route('/products/<int:product_id>', methods=['GET'])
def get_product(product_id):
    product = next((p for p in products if p['id'] == product_id), None)
    if product:
        return jsonify(product)
    else:
        return jsonify({"error": "Product not found"}), 404

if __name__ == '__main__':
    app.run(debug=True, port=5000)