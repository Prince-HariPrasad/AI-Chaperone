import pyaudio
import wave
import librosa
import numpy as np
import pandas as pd

from keras.models import load_model 
import json

def manual_audio_recording():
    audio = pyaudio.PyAudio()
    stream = audio.open(format = pyaudio.paInt16, channels = 1, rate = 44100, input = True, frames_per_buffer = 1024)
    frames = []

    print("Recording......")

    try:
        while True:
            data = stream.read(1024)
            frames.append(data)
    except KeyboardInterrupt:
        print("Audio Detected Successfully")
        pass

    stream.stop_stream()
    stream.close()
    audio.terminate()
    return audio, frames

def save_audio(audio, frames):
    sound_file = wave.open("audio_recording.wav","wb")
    sound_file.setnchannels(1)
    sound_file.setsampwidth(audio.get_sample_size(pyaudio.paInt16))
    sound_file.setframerate(44100)
    sound_file.writeframes(b''.join(frames))
    sound_file.close()

def load_recogniser(path):
    print("Initializing Emotion Classifier...")
    model = load_model(path + "\\speech_emotion_recognition.keras")
    with open(path + "\\classes.json") as file:
        classes = json.load(file)
    print("Emotion Classifier Initialized Successfully!!")
    return model, classes

def extract_mfcc(filename):
    y, sr = librosa.load(filename, offset = 0.5, duration=3, sr=None)
    mfcc = np.mean(librosa.feature.mfcc(y = y, sr = sr, n_mfcc = 40).T, axis = 0)
    return mfcc

def recognise_emotion(file, model, classes):
    mfcc = (pd.Series(file)).apply(lambda x: extract_mfcc(x))
    audio_data = [z for z in mfcc]
    audio_data = np.array(audio_data)
    audio_data = np.expand_dims(audio_data, -1)
    predictions = model.predict(audio_data)
    return classes[np.argmax(predictions)]

if __name__ == "__main__":
    print("SER Module started")
