from rest_framework import viewsets
from .models import UserRequest
from .serializers import UserRequestSerializer

class UserRequestViewSet(viewsets.ModelViewSet):
    queryset = UserRequest.objects.all()  # Получаем все заявки из БД
    serializer_class = UserRequestSerializer  # Используем этот сериализатор