from django.db import models


class ParsedOutage(models.Model):
    OUTAGE_TYPES = [
        ('hot_water', 'Отключение горячей воды'),
        ('cold_water', 'Отключение холодной воды'),
        ('electricity', 'Отключение электричества'),
        ('heating', 'Отопление'),
    ]

    addresses = models.TextField()  # Список адресов
    outage_type = models.CharField(max_length=20, choices=OUTAGE_TYPES, default='hot_water')
    start_date = models.DateTimeField()
    end_date = models.DateTimeField()
    raw_data = models.TextField()  # Исходные данные для отладки
    source = models.CharField(max_length=100, default='vpes.ru')
    is_parsed = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'outage_parser_parsedoutage'