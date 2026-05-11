from rest_framework import views, permissions, status
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from apps.meetings.models import Meeting
from .slack_service import slack_service

class SlackExportView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, meeting_id):
        meeting = get_object_or_404(Meeting, id=meeting_id, user=request.user)
        
        success, message = slack_service.send_report(meeting)
        
        if success:
            return Response({"detail": "Report sent to Slack successfully!"})
        else:
            return Response({"detail": f"Failed to send to Slack: {message}"}, status=status.HTTP_400_BAD_REQUEST)
