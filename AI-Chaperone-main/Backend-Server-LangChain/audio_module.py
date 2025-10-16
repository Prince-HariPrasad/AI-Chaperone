import os
from dotenv import load_dotenv
import requests
import pyttsx3

from elevenlabs import ElevenLabs
from elevenlabs.realtime_tts import RealtimeTextToSpeechClient

from ser.emo_rec import load_recogniser, recognise_emotion

load_dotenv()

class AudioProcessor:
    API_URL = "https://api-inference.huggingface.co/models/openai/whisper-large-v3"
    headers = {"Authorization": "Bearer "+os.getenv("HF_TOKEN")}
    savePath = "uploads\\sample.wav"
    responsePath = "uploads\\response_{org_id}_{user_id}.mp3"
    audioType = "audio/mp3"
    output_type = "mp3_44100_128"

    def __init__(self):
        self.emotion_model, self.classes = load_recogniser("ser\speech_emotion_recognition.keras")
        self.engine = pyttsx3.init()
        self.elevenlabs: RealtimeTextToSpeechClient = ElevenLabs().text_to_speech

    
    def speech_to_text(self, filename):
        with open(filename, "rb") as f:
            data = f.read()
        response = requests.post(AudioProcessor.API_URL, headers=AudioProcessor.headers, data=data)
        return response.json()
    
    def process_audio(self) -> tuple[str]:
        emotion = recognise_emotion(AudioProcessor.savePath, self.emotion_model, self.classes)
        print("Emotion recognized:", emotion)
        result = self.speech_to_text(AudioProcessor.savePath)
        if("error" in result):
            raise Exception("We are experiencing technical difficulties. Please wait...")
        return result["text"], emotion
    
    def convert_to_audio(self, data: dict[str, object], premium: bool = False) -> str:
        text = data["text"]
        voice_id = data.get("voice_id", None)

        ## Construct Response Path
        org_id = data["org_id"]
        user_id = data["user_id"]
        response_path = AudioProcessor.responsePath.replace("{org_id}", str(org_id)).replace("{user_id}", str(user_id))
        if(premium):
            response = self.elevenlabs.convert(
                voice_id = voice_id,
                text = text,
                output_format=AudioProcessor.output_type,
                model_id="eleven_multilingual_v2"
            )
            with open(response_path, "wb") as file:
                for chunk in response:
                    file.write(chunk)
        else:
            self.engine.save_to_file(text, response_path)
            self.engine.runAndWait()
        return response_path