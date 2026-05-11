from django.urls import path
from .views import ExportPDFView

urlpatterns = [
    path('meeting/<uuid:meeting_id>/pdf/', ExportPDFView.as_view(), name='export-pdf'),
]
