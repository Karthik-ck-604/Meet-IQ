import os
from django.http import FileResponse
from rest_framework import views, permissions, status
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from apps.meetings.models import Meeting
from .pdf_generator import generate_meeting_pdf

class ExportPDFView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, meeting_id):
        meeting = get_object_or_404(Meeting, id=meeting_id, user=request.user)
        
        if meeting.processing_status != Meeting.ProcessingStatus.COMPLETE:
            return Response(
                {"detail": "Meeting analysis is not complete."}, 
                status=status.HTTP_400_BAD_REQUEST
            )
            
        try:
            pdf_path = generate_meeting_pdf(meeting)
            response = FileResponse(
                open(pdf_path, 'rb'), 
                content_type='application/pdf'
            )
            response['Content-Disposition'] = f'attachment; filename="MeetIQ_Report_{meeting_id}.pdf"'
            
            # Note: We should probably delete the temp file after sending, 
            # but FileResponse needs it open. For a production app, 
            # we'd use a more robust cleanup or serve from S3.
            return response
        except Exception as e:
            return Response(
                {"detail": f"Failed to generate PDF: {str(e)}"}, 
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
