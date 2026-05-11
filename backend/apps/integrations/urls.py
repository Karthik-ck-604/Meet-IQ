from django.urls import path
from .views import SlackExportView

urlpatterns = [
    path('meeting/<uuid:meeting_id>/slack/', SlackExportView.as_view(), name='slack-export'),
    # Integration endpoints will go here
]
