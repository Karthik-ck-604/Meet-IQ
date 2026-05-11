from rest_framework import generics, permissions, status, parsers
from rest_framework.response import Response
from .models import Meeting, ActionItem, KeyDecision
from .serializers import (
    MeetingSerializer, MeetingCreateSerializer, 
    ActionItemSerializer, KeyDecisionSerializer
)
from apps.processing.tasks import process_meeting

class MeetingListCreateView(generics.ListCreateAPIView):
    permission_classes = (permissions.IsAuthenticated,)
    serializer_class = MeetingSerializer

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return MeetingCreateSerializer
        return MeetingSerializer

    def get_queryset(self):
        return Meeting.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        meeting = serializer.save(user=self.request.user)
        # Trigger Celery task
        process_meeting.delay(str(meeting.id))
        return meeting

class ActionItemListView(generics.ListAPIView):
    permission_classes = (permissions.IsAuthenticated,)
    serializer_class = ActionItemSerializer

    def get_queryset(self):
        return ActionItem.objects.filter(meeting__user=self.request.user)

class KeyDecisionListView(generics.ListAPIView):
    permission_classes = (permissions.IsAuthenticated,)
    serializer_class = KeyDecisionSerializer

    def get_queryset(self):
        return KeyDecision.objects.filter(meeting__user=self.request.user)

class MeetingDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = (permissions.IsAuthenticated,)
    serializer_class = MeetingSerializer

    def get_queryset(self):
        return Meeting.objects.filter(user=self.request.user)

class MeetingStatusView(generics.RetrieveAPIView):
    permission_classes = (permissions.IsAuthenticated,)
    
    def get_queryset(self):
        return Meeting.objects.filter(user=self.request.user)
    
    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        return Response({
            'id': instance.id,
            'processing_status': instance.processing_status,
            'error_message': instance.error_message
        })
