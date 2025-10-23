from django.db import models


class UserRequest(models.Model):
    PROBLEM_TYPES = [
        ('no_hot_water', 'Нет горячей воды'),
        ('no_water', 'Нет воды'),
        ('no_electricity', 'Нет электричества'),
        ('no_heating', 'Нет отопления'),
    ]

    address = models.CharField(max_length=255)
    entrance = models.CharField(max_length=10)
    floor = models.CharField(max_length=10)
    apartment = models.CharField(max_length=10)
    problem_type = models.CharField(max_length=20, choices=PROBLEM_TYPES)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, default='new')