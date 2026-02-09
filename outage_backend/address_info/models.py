from django.db import models

class UserRequest(models.Model):
    # Типы проблем для выпадающего списка
    PROBLEM_TYPES = [
        ('no_hot_water', 'Нет горячей воды'),
        ('no_water', 'Нет воды'),
        ('no_electricity', 'Нет электричества'),
        ('no_heating', 'Нет отопления'),
    ]

    address = models.CharField(max_length=255)  # Адрес проблемы
    entrance = models.CharField(max_length=10)  # Подъезд
    floor = models.CharField(max_length=10)     # Этаж
    apartment = models.CharField(max_length=10) # Квартира
    problem_type = models.CharField(max_length=20, choices=PROBLEM_TYPES)  # Тип проблемы из списка
    description = models.TextField(blank=True)  # Дополнительное описание (необязательное)
    created_at = models.DateTimeField(auto_now_add=True)  # Автоматическая дата создания
    status = models.CharField(max_length=20, default='new')  # Статус заявки