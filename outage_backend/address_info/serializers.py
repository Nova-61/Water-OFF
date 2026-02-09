from rest_framework import serializers
from .models import UserRequest

class UserRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserRequest          # Указываем модель для сериализации
        fields = '__all__'           # Включаем все поля модели в API