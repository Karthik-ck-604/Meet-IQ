from rest_framework import serializers
from .models import Meeting, ActionItem, KeyDecision

class ActionItemSerializer(serializers.ModelSerializer):
    meeting_name = serializers.CharField(source='meeting.name', read_only=True)
    class Meta:
        model = ActionItem
        fields = '__all__'

class KeyDecisionSerializer(serializers.ModelSerializer):
    meeting_name = serializers.CharField(source='meeting.name', read_only=True)
    class Meta:
        model = KeyDecision
        fields = '__all__'

class MeetingSerializer(serializers.ModelSerializer):
    action_items = ActionItemSerializer(many=True, read_only=True)
    key_decisions = KeyDecisionSerializer(many=True, read_only=True)

    class Meta:
        model = Meeting
        fields = '__all__'
        read_only_fields = ('user', 'processing_status', 'created_at')

class MeetingCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Meeting
        fields = ('name', 'meeting_date', 'input_type', 'audio_file', 'transcript', 'language')
