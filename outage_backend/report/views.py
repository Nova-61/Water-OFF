from rest_framework import viewsets, status
from rest_framework.decorators import action, api_view
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from django.utils import timezone
from django.db.models import Q
from .models import Outage, Address, OutageUpdate
from .serializers import OutageSerializer, AddressSerializer, OutageUpdateSerializer


class OutageViewSet(viewsets.ModelViewSet):
    queryset = Outage.objects.all()
    serializer_class = OutageSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['outage_type', 'status', 'severity']
    @action(detail=False, methods=['get'])
    def active(self, request):
        now = timezone.now()
        active_outages = self.get_queryset().filter(
            start_date__lte=now,
            end_date__gte=now,
            status__in=['planned', 'in_progress']
        )
        serializer = self.get_serializer(active_outages, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def upcoming(self, request):
        upcoming_outages = self.get_queryset().filter(
            start_date__gt=timezone.now(),
            status='planned'
        )[:10]
        serializer = self.get_serializer(upcoming_outages, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['post'])
    def add_update(self, request, pk=None):
        outage = self.get_object()
        serializer = OutageUpdateSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(outage=outage)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTеTP_400_BAD_REQUEST)


@api_view(['GET'])
def search_outages(request):
    address_query = request.GET.get('address', '')

    outages = Outage.objects.filter(
        address__address__icontains=address_query
    )

    serializer = OutageSerializer(outages, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def widget_data(request):

    address = request.GET.get('address', '')

    widget_data = {
        'active_outages': [],
        'upcoming_outages': [],
        'stats': {
            'total_active': 0,
            'total_upcoming': 0,
        }
    }

    now = timezone.now()

    if address:
        active_outages = Outage.objects.filter(
            address__address__icontains=address,
            start_date__lte=now,
            end_date__gte=now,
            status__in=['in_progress', 'planned']
        )[:5]

        widget_data['active_outages'] = OutageSerializer(
            active_outages,
            many=True
        ).data

    upcoming_outages = Outage.objects.filter(
        start_date__gt=now,
        status='planned'
    ).order_by('start_date')[:3]

    widget_data['upcoming_outages'] = OutageSerializer(
        upcoming_outages,
        many=True
    ).data

    widget_data['stats']['total_active'] = Outage.objects.filter(
        start_date__lte=now,
        end_date__gte=now
    ).count()

    widget_data['stats']['total_upcoming'] = Outage.objects.filter(
        start_date__gt=now
    ).count()

    return Response(widget_data)