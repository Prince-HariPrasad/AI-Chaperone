import os
from dotenv import load_dotenv
import requests
import pandas as pd

from groq import Groq
import pyttsx3
from elevenlabs.client import ElevenLabs
from elevenlabs import VoiceSettings

from ..ser.emo_rec import load_recogniser, recognise_emotion
from ...utils import extract_details_from_id
from ..firebase.firestore import FirestoreUtil

load_dotenv()

class AudioManager:
    headers = {"Authorization": "Bearer "+os.getenv("HF_TOKEN")}
    elevenlabs_voices_path = "ai_chaperone/utils/voices.csv"
    model_ids = {
        "huggingface": "openai/whisper-large-v3",
        "huggingface_api": "https://api-inference.huggingface.co/models/openai/whisper-large-v3",
        "groq": "whisper-large-v3",
        "elevenlabs": "eleven_multilingual_v2",
    }

    def __init__(self, config: dict[str, str] = None):
        self.tts_engine = pyttsx3.init()
        self.elevenlabs = ElevenLabs()
        self.groq = Groq()
        self.default_stt = "hf" if config is None else config["stt"]
        self.default_tts = "elevenlabs" if config is None else config["tts"]
        self.config = config if config is not None else {
            "elevenlabs":{
                "name":"Brian"
            }
        }
        print("Default Config:", self.default_stt, self.default_tts)
        self.elevenlabs_voices = pd.read_csv(AudioManager.elevenlabs_voices_path)
    
    def speech_to_text_with_hf(self, audio_data: bytes) -> dict:
        url = AudioManager.model_ids["huggingface_api"]
        response = requests.post(url, headers=AudioManager.headers, data=audio_data)
        return response.json()
    
    def speech_to_text_with_groq(self, audio_data: bytes) -> dict:
        response = self.groq.audio.transcriptions.create(
            model=AudioManager.model_ids["groq"],
            file=audio_data
        )
        return {
            "text": response.text,
            "status": "Success"
        }
    
    def speech_to_text(self, audio_data: bytes) -> dict:
        if self.default_stt == "hf":
            return self.speech_to_text_with_hf(audio_data)
        if self.default_stt == "groq":
            return self.speech_to_text_with_groq(audio_data)
        raise Exception("Default not configured properly. Please check once again!!")
    
    def run_tts_engine(self, text: str, response_path: str) -> None:
        self.tts_engine.save_to_file(text, response_path)
        self.tts_engine.runAndWait()

    def get_voice_id_by_name(self, name: str) -> str:
        voice = self.elevenlabs_voices[self.elevenlabs_voices["name"] == name]
        if not voice.empty:
            return voice.iloc[0]["voice_id"]
        raise Exception(f"Voice '{name}' not found in ElevenLabs voices.")
    
    def run_elevenlabs(self, text: str, response_path: str) -> None:
        voice_config = self.config["elevenlabs"]
        voice_id = self.get_voice_id_by_name(voice_config["name"])
        response_iterator = self.elevenlabs.text_to_speech.convert(
            voice_id=voice_id,
            output_format="mp3_44100_128",
            text=text,
            model_id=AudioManager.model_ids["elevenlabs"],
        )
        with open(response_path, 'wb') as file:
            for chunk in response_iterator:
                file.write(chunk)
    
    def text_to_speech(self, text: str, response_path: str) -> None:
        if self.default_tts == "tts_engine":
            self.run_tts_engine(text, response_path)
        elif self.default_tts == "elevenlabs":
            self.run_elevenlabs(text, response_path)
        else:
            raise Exception("Default not configured properly. Please check once again!!")

class AudioProcessor:
    save_path = "ai_chaperone\\uploads\\request_{{chat_id}}.wav"
    response_path = "ai_chaperone\\uploads\\response_{{chat_id}}.mp3"
    audio_type = "audio/mpeg"

    def __init__(self, default_config: dict[str, str] = None):
        print("Initializing Audio Module...")
        self.emotion_model, self.classes = load_recogniser("ai_chaperone\\utils\\ser")
        self.audio_manager = AudioManager(default_config)
        self.db_interface = FirestoreUtil()
        print("Audio Module Initialized Successfully!!\n\n")
    
    def save_audiofile(self, audio_file, chat_id: str) -> str:
        file_path = AudioProcessor.save_path.replace("{{chat_id}}", chat_id)
        with open(file_path, 'wb+') as destination:
            for chunk in audio_file.chunks():
                destination.write(chunk)
        return file_path

    def speech_to_text(self, filename):
        with open(filename, "rb") as audio_file:
            data = audio_file.read()
        result = self.audio_manager.speech_to_text(data)
        if("error" in result):
            raise Exception("We are experiencing technical difficulties. Please wait...")
        return result["text"]
        
    def process_audio(self, file, chat_id: str) -> tuple[str]:
        file_path = self.save_audiofile(file, chat_id)
        emotion = recognise_emotion(file_path, self.emotion_model, self.classes)
        print("Emotion recognized:", emotion)
        text = self.speech_to_text(file_path)

        ## Push Emotion Data to Firebase
        print("Sending data to Firebase...")
        org_id, user_id = extract_details_from_id(chat_id)
        self.db_interface.setup_health_data(user_id, org_id)
        uid = self.db_interface.fetch_user_data_by_user_id(user_id, org_id, send_ref_id=True)
        data = {
            "timestamp": pd.Timestamp.now(),
            "emotion": emotion
        }
        self.db_interface.insert_data(f"health_data/{uid}/mental_health", None, data)

        return text, emotion
    
    def convert_to_audio(self, text: str, chat_id: str) -> str:
        save_path = AudioProcessor.response_path.replace("{{chat_id}}", chat_id)
        self.audio_manager.text_to_speech(text, save_path)
        print("Audio file converted!!\nSending Audio file...")
        return save_path
