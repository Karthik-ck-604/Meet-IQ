import time
from celery import shared_task
from django.utils import timezone
from apps.meetings.models import Meeting, ActionItem, KeyDecision
from .stt_service import stt_service
from .gemini_service import gemini_service

@shared_task
def process_meeting(meeting_id):
    try:
        meeting = Meeting.objects.get(id=meeting_id)
    except Meeting.DoesNotExist:
        return

    start_time = time.time()
    meeting.processing_status = Meeting.ProcessingStatus.TRANSCRIBING
    meeting.save()

    # 1. Transcription (if audio)
    if meeting.input_type == Meeting.InputType.AUDIO and meeting.audio_file:
        transcript, confidence = stt_service.transcribe_audio(
            meeting.audio_file.path, 
            language_code=meeting.language
        )
        if transcript:
            meeting.transcript = transcript
            meeting.stt_confidence = confidence
        else:
            # If STT fails or is not configured, we might use a dummy transcript for demo
            # or fail the process.
            if not meeting.transcript:
                meeting.processing_status = Meeting.ProcessingStatus.FAILED
                meeting.error_message = "Transcription failed."
                meeting.save()
                return

    # 2. Intelligence Extraction
    meeting.processing_status = Meeting.ProcessingStatus.EXTRACTING
    meeting.save()

    intel = gemini_service.extract_intelligence(meeting.transcript)
    
    if intel:
        # Update meeting details
        meeting.summary = intel.get('summary', '')
        if not meeting.name or meeting.name == 'Untitled Meeting':
            meeting.name = intel.get('name', meeting.name)
        
        # Save Action Items
        for item in intel.get('action_items', []):
            ActionItem.objects.create(
                meeting=meeting,
                task=item.get('task'),
                owner=item.get('owner', 'Unassigned'),
                priority=item.get('priority', 'Medium'),
                deadline=item.get('deadline')
            )
            
        # Save Key Decisions
        for i, decision in enumerate(intel.get('key_decisions', [])):
            KeyDecision.objects.create(
                meeting=meeting,
                decision=decision,
                order=i
            )
            
        meeting.processing_status = Meeting.ProcessingStatus.COMPLETE
    else:
        meeting.processing_status = Meeting.ProcessingStatus.FAILED
        meeting.error_message = "Intelligence extraction failed."

    end_time = time.time()
    meeting.processing_time_ms = int((end_time - start_time) * 1000)
    meeting.save()
