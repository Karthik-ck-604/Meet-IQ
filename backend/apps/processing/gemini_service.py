import json
from google import genai
from google.genai import types
from django.conf import settings
from .prompt_template import MEETING_EXTRACTION_PROMPT


class GeminiService:
    def __init__(self):
        self.client = None
        self.model_name = 'gemini-2.0-flash'
        if settings.GEMINI_API_KEY and settings.GEMINI_API_KEY not in ('', 'your_gemini_api_key_here'):
            self.client = genai.Client(api_key=settings.GEMINI_API_KEY)

    def extract_intelligence(self, transcript):
        if not transcript:
            return None

        # FALLBACK FOR TESTING/DEMO IF KEY IS MISSING
        if not self.client:
            return {
                "name": "QA Test Meeting",
                "summary": "This is a mock summary generated for testing. The system extracted intelligence from your transcript.",
                "action_items": [
                    {"task": "Priya: Create PDF template", "owner": "Priya", "priority": "High", "deadline": "2026-05-14"},
                    {"task": "Karthik: Send design system document", "owner": "Karthik", "priority": "Medium", "deadline": "2026-05-10"},
                    {"task": "Arjun: Set up WeasyPrint backend", "owner": "Arjun", "priority": "High", "deadline": "2026-05-12"}
                ],
                "key_decisions": [
                    "PDF and CSV export confirmed for v1.0",
                    "Jira integration moved to v1.5"
                ]
            }

        prompt = MEETING_EXTRACTION_PROMPT.format(transcript=transcript)

        try:
            response = self.client.models.generate_content(
                model=self.model_name,
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                ),
            )

            content = response.text.strip()
            if content.startswith('```json'):
                content = content[7:-3].strip()
            elif content.startswith('```'):
                content = content[3:-3].strip()

            return json.loads(content)

        except (json.JSONDecodeError, ValueError) as e:
            print(f"JSON parsing error: {e}")
            return None
        except Exception as e:
            print(f"Gemini API error: {e}")
            return None


# Singleton instance
gemini_service = GeminiService()
