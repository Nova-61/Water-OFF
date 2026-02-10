import os
import sys
import django
from pathlib import Path

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'outage_backend.settings')
django.setup()

# Now we can import models
from django.utils import timezone
from datetime import timedelta
from report.models import Address, Outage, OutageUpdate
from address_info.models import UserRequest

# Create more sample data
print("Creating additional sample data...")

# Create addresses
addresses_data = [
    'Ул. Красная, д. 1',
    'Ул. Ленина, д. 25',
    'Ул. Троцкого, д. 77',
    'Пр. Мира, д. 45',
]

addresses = []
for addr_str in addresses_data:
    try:
        addr = Address.objects.get(address=addr_str)
    except:
        addr = Address.objects.create(address=addr_str)
    addresses.append(addr)

# Create various outages
now = timezone.now()

outages_data = [
    {
        'address': addresses[0],
        'outage_type': 'hot_water',
        'start_date': now - timedelta(hours=1),
        'end_date': now + timedelta(hours=1),
        'description': 'Плановое отключение горячей воды',
        'status': 'in_progress',
    },
    {
        'address': addresses[1],
        'outage_type': 'electricity',
        'start_date': now + timedelta(hours=2),
        'end_date': now + timedelta(hours=4),
        'description': 'Плановое отключение электричества',
        'status': 'planned',
    },
    {
        'address': addresses[2],
        'outage_type': 'heating',
        'start_date': now + timedelta(days=1),
        'end_date': now + timedelta(days=1, hours=6),
        'description': 'Плановое отключение отопления',
        'status': 'planned',
    },
    {
        'address': addresses[3],
        'outage_type': 'cold_water',
        'start_date': now - timedelta(days=1),
        'end_date': now - timedelta(hours=12),
        'description': 'Завершенное отключение',
        'status': 'completed',
    },
]

for data in outages_data:
    try:
        Outage.objects.create(**data)
    except:
        pass

# Create some user requests
requests_data = [
    {
        'address': 'Ул. Красная, д. 1, кв. 5',
        'entrance': '1',
        'floor': '2',
        'apartment': '5',
        'problem_type': 'no_hot_water',
        'description': 'Нет горячей воды уже 2 часа',
        'status': 'new',
    },
    {
        'address': 'Ул. Ленина, д. 25, кв. 120',
        'entrance': '3',
        'floor': '5',
        'apartment': '120',
        'problem_type': 'no_electricity',
        'description': 'Отключение электричества',
        'status': 'new',
    },
]

for req_data in requests_data:
    try:
        UserRequest.objects.create(**req_data)
    except:
        pass

print("✓ Sample data created successfully!")
print(f"Total addresses: {Address.objects.count()}")
print(f"Total outages: {Outage.objects.count()}")
print(f"Total user requests: {UserRequest.objects.count()}")
