from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from outage_backend.report.views import OutageViewSet, search_outages, widget_data
from outage_backend.addres_info.views import UserRequestViewSet

router = DefaultRouter()
router.register('report', OutageViewSet)
router.register('addres_info', UserRequestViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),

    path('api/search/', search_outages, name='search-report'),
    path('api/widget-data/', widget_data, name='widget-data'),

    path('api/docs/', include('drf_yasg.urls')),
]