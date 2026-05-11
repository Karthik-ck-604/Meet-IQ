from django.db import models
from django.conf import settings
import uuid

class Meeting(models.Model):
    class InputType(models.TextChoices):
        AUDIO = 'audio', 'Audio'
        TEXT = 'text', 'Text'

    class ProcessingStatus(models.TextChoices):
        PENDING = 'pending', 'Pending'
        TRANSCRIBING = 'transcribing', 'Transcribing'
        EXTRACTING = 'extracting', 'Extracting'
        COMPLETE = 'complete', 'Complete'
        FAILED = 'failed', 'Failed'

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='meetings')
    name = models.CharField(max_length=255, blank=True, default='Untitled Meeting')
    meeting_date = models.DateField(blank=True, null=True)
    input_type = models.CharField(max_length=10, choices=InputType.choices)
    audio_file = models.FileField(upload_to='meetings/audio/', blank=True, null=True)
    audio_file_key = models.CharField(max_length=500, blank=True, null=True)
    transcript = models.TextField(blank=True, null=True)
    summary = models.TextField(blank=True, null=True)
    language = models.CharField(max_length=10, default='en-IN')
    stt_confidence = models.FloatField(default=0.0)
    processing_status = models.CharField(max_length=15, choices=ProcessingStatus.choices, default='pending')
    processing_time_ms = models.IntegerField(default=0)
    retry_count = models.IntegerField(default=0)
    error_message = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'meetings'
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} — {self.user.email}"


class ActionItem(models.Model):
    class Priority(models.TextChoices):
        HIGH = 'High', 'High'
        MEDIUM = 'Medium', 'Medium'
        LOW = 'Low', 'Low'

    class Status(models.TextChoices):
        TODO = 'todo', 'To Do'
        IN_PROGRESS = 'in_progress', 'In Progress'
        DONE = 'done', 'Done'

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    meeting = models.ForeignKey(Meeting, on_delete=models.CASCADE, related_name='action_items')
    task = models.TextField()
    owner = models.CharField(max_length=255, default='Unassigned')
    deadline = models.DateField(blank=True, null=True)
    priority = models.CharField(max_length=10, choices=Priority.choices, default='Medium')
    confidence = models.FloatField(default=0.0)
    status = models.CharField(max_length=15, choices=Status.choices, default='todo')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'action_items'
        ordering = ['priority', 'deadline']


class KeyDecision(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    meeting = models.ForeignKey(Meeting, on_delete=models.CASCADE, related_name='key_decisions')
    decision = models.TextField()
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'key_decisions'
        ordering = ['order']
