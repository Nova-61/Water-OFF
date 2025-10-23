from rest_framework import serializers
from .models import Outage, Address, OutageUpdate


class AddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Address
        fields = '__all__'


class OutageUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = OutageUpdate
        fields = '__all__'


class OutageSerializer(serializers.ModelSerializer):
    address_info = AddressSerializer(source='address', read_only=True)
    updates = OutageUpdateSerializer(many=True, read_only=True)
    duration = serializers.SerializerMethodField()
    is_active = serializers.SerializerMethodField()

    class Meta:
        model = Outage
        fields = '__all__'

    def get_duration(self, obj):
        if obj.start_date and obj.end_date:
            return obj.end_date - obj.start_date
        return None

    def get_is_active(self, obj):
        from django.utils import timezone
        now = timezone.now()
        return obj.start_date <= now <= obj.end_date