from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS

app = Flask(__name__, static_folder="static")
CORS(app)


@app.route("/api/guests", methods=["GET"])
def get_guests():
    """
    Returns a list of sample guest names in JSON format.
    """
    guests = [
        {"id": 1, "name": "Alice Johnson"},
        {"id": 2, "name": "Michael Lee"},
        {"id": 3, "name": "Sophia Williams"},
    ]

    response = {
        "status": "success",
        "count": len(guests),
        "data": guests
    }

    return jsonify(response), 200


@app.route("/")
def serve_index():
    """Serve the main HTML page."""
    return send_from_directory(app.static_folder, "index.html")


if __name__ == "__main__":
    app.run(debug=True)
