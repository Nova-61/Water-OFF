from django.core.management.base import BaseCommand
from outage_parser.parser import parse_and_save_outages


class Command(BaseCommand):
    help = 'Парсит данные об отключениях с vpes.ru'

    def handle(self, *args, **options):
        self.stdout.write('Начинаем парсинг отключений...')

        count = parse_and_save_outages()

        if count > 0:
            self.stdout.write(
                self.style.SUCCESS(f'Успешно сохранено {count} отключений')
            )
        else:
            self.stdout.write(
                self.style.WARNING('Не удалось получить данные об отключениях')
            )