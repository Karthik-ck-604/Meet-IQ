import os
from google.cloud import speech
from django.conf import settings

class STTService:
    def __init__(self):
        if settings.GOOGLE_STT_KEY_FILE and os.path.exists(settings.GOOGLE_STT_KEY_FILE):
            self.client = speech.SpeechClient.from_service_account_file(settings.GOOGLE_STT_KEY_FILE)
        else:
            self.client = None

    def transcribe_audio(self, audio_file_path, language_code='en-IN'):
        if not self.client:
            print("STT client not configured. Skipping transcription.")
            return None, 0.0

        with open(audio_file_path, "rb") as audio_file:
            content = audio_file.read()

        audio = speech.RecognitionAudio(content=content)
        config = speech.RecognitionConfig(
            encoding=speech.RecognitionConfig.AudioEncoding.LINEAR16,
            sample_rate_hertz=16000,
            language_code=language_code,
            enable_automatic_punctuation=True,
            model="latest_long",
        )

        try:
            response = self.client.recognize(config=config, audio=audio)
            
            transcript = ""
            confidence = 0.0
            count = 0
            
            for result in response.results:
                transcript += result.alternatives[0].transcript + " "
                confidence += result.alternatives[0].confidence
                count += 1
            
            avg_confidence = confidence / count if count > 0 else 0.0
            return transcript.strip(), avg_confidence
            
        except Exception as e:
            print(f"STT API error: {e}")
            return None, 0.0

# Singleton instance
stt_service = STTService()
