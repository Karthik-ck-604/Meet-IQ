from django.urls import path
from .views import (
    MeetingListCreateView, MeetingDetailView, MeetingStatusView,
    ActionItemListView, KeyDecisionListView
)

urlpatterns = [
    path('', MeetingListCreateView.as_view(), name='meeting-list-create'),
    path('action-items/', ActionItemListView.as_view(), name='action-item-list'),
    path('decisions/', KeyDecisionListView.as_view(), name='key-decision-list'),
    path('<uuid:pk>/', MeetingDetailView.as_view(), name='meeting-detail'),
    path('<uuid:pk>/status/', MeetingStatusView.as_view(), name='meeting-status'),
]
