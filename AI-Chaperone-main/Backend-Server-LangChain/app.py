from flask import Flask, jsonify, request, send_file
from flask_cors import CORS
from dotenv import load_dotenv
import json
import os

from audio_module import AudioProcessor
from conv_chain_manager import ConvChainManager

load_dotenv()

app = Flask(__name__)
CORS(app)

ccm = ConvChainManager()
aup = AudioProcessor()

print("App initialized!!")

async def chatWithAgent(id, query):
   conv_chain = ccm.fetch_conv_chain(id)
   print("Chatting with user..")
   response = conv_chain.predict(input=query)
   return {
      'processed':True, 
      'response':response
   }

async def askRAGAgent(question):
   rag_agent = ccm.fetch_rag_agent()
   print("Asking RAG Agent:")
   query = {"input": question}
   response = rag_agent.invoke(query)
   return response["answer"]

@app.route("/")
def greet():
   return jsonify({"status":"Connected","message":"Hello World"})

@app.route("/upload/<string:id>", methods=["POST"])
async def processAudioData(id):
   try: 
      file = request.files["audioFile"]
      file.save(aup.savePath)
      query, emotion = aup.process_audio()
      print("Audio file processed! Query:", query)
      result = await chatWithAgent(id, query)
      print("Obtained response!!", result)
      if(not request.args.get("text_only")):
         print("Converting to Audiio...")
         data = {"text": result["response"], "org_id": 45389, "user_id": 10001}
         audio_path = aup.convert_to_audio(data)
         print("Audio file converted!!\nSending Audio file...")
         return send_file(audio_path, mimetype=aup.audioType)
      return jsonify({ "response":result })
   except Exception as e:
      print("Error handling audio upload:", e)
      return jsonify({"message":"Error processing audio", "error": repr(e)}), 500
   
@app.route("/chat/enquiry/<string:id>", methods=["POST"])
async def chat(id):
   question = request.json["question"]
   response = await askRAGAgent(question)
   return jsonify({"result": response})

@app.route("/chat/virtual_assistant/<string:id>", methods=["POST"])
async def chat_with_user(id):
   query = request.json["question"]
   print("Id:", id)
   print("Query:", query)
   response = await chatWithAgent(id, query)
   return jsonify(response)

@app.route("/chat/virtual_assistant/<string:id>/history", methods=["GET", "DELETE"])
def fetchHistory(id):
   clear_history = request.args.get('clear', default=False, type=bool)
   print(clear_history, id)
   messages = []
   try:
      if clear_history:
         print("Clearing History...")
         ccm.clear_cache(id)
         return jsonify({ "message":"History Cleared successfully!!"})
      with open(os.path.join("history", id+".json"), 'r') as f:
         messages = json.loads(f.read())
   except FileNotFoundError:
      pass
   return jsonify({"history": messages[2:]})

@app.route("/test", methods=["GET", "POST"])
def test():
   data = request.json
   print(data)
   return jsonify({"message":"Obtained Data"})
   
@app.route("/predict")
def predict():
   return jsonify({"Message":"Path under construction"})

if __name__=="__main__":
   print("Hello World!!")
   app.run(host="0.0.0.0",debug=True)