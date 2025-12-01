from flask import Flask, request, jsonify
app = Flask(__name__)

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json(force=True)
    # simple mock response
    return jsonify({
        "mocked": True,
        "prediction": {"pneumonia": 0.05, "edema": 0.01},
        "imagePath": data.get("imagePath")
    })


@app.route('/', methods=['GET'])
def root():
    return jsonify({"ok": True, "service": "ai"})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001)
