from django.db import models


class Address(models.Model):

    address = models.CharField(max_length=255)
    entrance = models.CharField(max_length=10, blank=True)
    floor = models.CharField(max_length=10, blank=True)
    apartment = models.CharField(max_length=10, blank=True)
    latitude = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    longitude = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.address} - кв {self.apartment}"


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

    address = models.ForeignKey(Address, on_delete=models.CASCADE, related_name='report')
    outage_type = models.CharField(max_length=20, choices=OUTAGE_TYPES)
    start_date = models.DateTimeField()
    end_date = models.DateTimeField()
    description = models.TextField()
    is_planned = models.BooleanField(default=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='planned')
    severity = models.IntegerField(default=1)
    affected_users = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.get_outage_type_display()} - {self.address}"


class OutageUpdate(models.Model):
    outage = models.ForeignKey(Outage, on_delete=models.CASCADE, related_name='updates')
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_important = models.BooleanField(default=False)

    def __str__(self):
        return f"Update for {self.outage}"