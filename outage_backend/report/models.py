from django.db import models

class Address(models.Model):
    address = models.CharField(max_length=255)              # Адрес
    entrance = models.CharField(max_length=10, blank=True)  # Подъезд (необязательно)
    floor = models.CharField(max_length=10, blank=True)     # Этаж (необязательно)
    apartment = models.CharField(max_length=10, blank=True) # Квартира (необязательно)
    latitude = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)  # Широта
    longitude = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True) # Долгота
    created_at = models.DateTimeField(auto_now_add=True)    # Дата создания
    updated_at = models.DateTimeField(auto_now=True)        # Дата обновления

class Outage(models.Model):
    OUTAGE_TYPES = [
        ('hot_water', 'Отключение горячей воды'),
        ('cold_water', 'Отключение холодной воды'),
        ('electricity', 'Отключение электричества'),
        ('heating', 'Отопление'),
    ]
    STATUS_CHOICES = [
        ('planned', 'Запланировано'),
        ('in_progress', 'В процессе'),
        ('completed', 'Завершено'),
        ('cancelled', 'Отменено'),
    ]

    address = models.ForeignKey(Address, on_delete=models.CASCADE, related_name='report')  # Связь с адресом
    outage_type = models.CharField(max_length=20, choices=OUTAGE_TYPES)  # Тип отключения
    start_date = models.DateTimeField()    # Дата начала отключения
    end_date = models.DateTimeField()      # Дата окончания отключения
    description = models.TextField()       # Описание отключения
    is_planned = models.BooleanField(default=True)  # Запланированное или аварийное
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='planned')  # Статус
    severity = models.IntegerField(default=1)       # Уровень серьезности (1-5)
    affected_users = models.IntegerField(default=0) # Количество затронутых пользователей
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

class OutageUpdate(models.Model):
    outage = models.ForeignKey(Outage, on_delete=models.CASCADE, related_name='updates')  # Связь с отключением
    message = models.TextField()           # Текст обновления
    created_at = models.DateTimeField(auto_now_add=True)  # Дата обновления
    is_important = models.BooleanField(default=False)     # Важное обновление