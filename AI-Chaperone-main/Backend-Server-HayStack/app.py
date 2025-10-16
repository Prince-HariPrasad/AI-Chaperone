from flask import Flask, jsonify, request
from flask_cors import CORS
from interact import init_pipeline, generate_response

pipeline = init_pipeline()

app = Flask(__name__)
CORS(app)

@app.route('/')
def hello():
    return jsonify({"message":"Hello there!!", 'connected':True })

@app.route('/ask', methods=["GET", "POST"])
def query():
    query = request.form.get('question')
    response = generate_response(query, pipeline)
    return jsonify({
        'processed':True, 
        'response':response
    })
@app.route("/test", methods=['GET', 'POST'])
def print_request():
    data = request.json
    print("Test data arrived!!")
    print(data)
    return jsonify({"message":"This is Mysteria, your virtual assistant designed in aiding you.", "status":"Completed"})

if __name__=="__main__":
    app.run(host="0.0.0.0", debug=True)