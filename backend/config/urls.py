from django.contrib import admin
from django.urls import path, include
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

from django.shortcuts import redirect

def root_redirect(request):
    return redirect('/api/docs/')

urlpatterns = [
    path('', root_redirect),
    path('admin/', admin.site.urls),
    path('api/auth/', include('apps.accounts.urls')),
    path('api/meetings/', include('apps.meetings.urls')),
    path('api/export/', include('apps.exports.urls')),
    path('api/integrations/', include('apps.integrations.urls')),
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/docs/', SpectacularSwaggerView.as_view(), name='docs'),
]
