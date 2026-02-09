import requests
from bs4 import BeautifulSoup
from datetime import datetime
import re
from typing import List, Dict
from .models import ParsedOutage


class VPESParser:
    def __init__(self):
        self.base_url = "https://www.vpes.ru/potrebitelyu/offs/"
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        })

    def parse_date_time(self, date_str: str) -> datetime:
        """Парсит дату и время из строки формата '20.10.2025 09:00:00'"""
        try:
            return datetime.strptime(date_str, '%d.%m.%Y %H:%M:%S')
        except ValueError:
            return None

    def extract_dates(self, time_text: str) -> tuple:
        """Извлекает даты начала и окончания из текста времени"""
        pattern = r'С (\d{2}\.\d{2}\.\d{4} \d{2}:\d{2}:\d{2}) до (\d{2}\.\d{2}\.\d{4} \d{2}:\d{2}:\d{2})'
        matches = re.findall(pattern, time_text)
        if matches:
            start_str, end_str = matches[0]
            start_date = self.parse_date_time(start_str)
            end_date = self.parse_date_time(end_str)
            return start_date, end_date
        return None, None

    def determine_outage_type(self, addresses_text: str) -> str:
        """Определяет тип отключения по тексту адресов"""
        if 'горяч' in addresses_text.lower():
            return 'hot_water'
        elif 'холодн' in addresses_text.lower():
            return 'cold_water'
        elif 'электр' in addresses_text.lower():
            return 'electricity'
        elif 'отоплен' in addresses_text.lower():
            return 'heating'
        else:
            return 'hot_water'  # по умолчанию

    def parse_table(self) -> List[Dict]:
        """Парсит таблицу с отключениями"""
        try:
            response = self.session.get(self.base_url, timeout=10)
            response.raise_for_status()

            soup = BeautifulSoup(response.content, 'html.parser')

            # Ищем таблицу с отключениями
            table = soup.find('table', {'border': '1', 'cellpadding': '0', 'cellspacing': '0'})
            if not table:
                print("Таблица не найдена")
                return []

            outages = []
            rows = table.find_all('tr')[1:]  # Пропускаем заголовок

            for row in rows:
                cells = row.find_all('td')
                if len(cells) >= 2:
                    addresses = cells[0].get_text(strip=True)
                    time_text = cells[1].get_text(strip=True)

                    start_date, end_date = self.extract_dates(time_text)
                    outage_type = self.determine_outage_type(addresses)

                    if start_date and end_date:
                        outage_data = {
                            'addresses': addresses,
                            'start_date': start_date,
                            'end_date': end_date,
                            'outage_type': outage_type,
                            'raw_data': f"Адреса: {addresses}\nВремя: {time_text}",
                            'time_text': time_text
                        }
                        outages.append(outage_data)

            return outages

        except requests.RequestException as e:
            print(f"Ошибка при запросе: {e}")
            return []
        except Exception as e:
            print(f"Ошибка при парсинге: {e}")
            return []

    def save_outages(self, outages: List[Dict]):
        """Сохраняет распарсенные отключения в базу"""
        for outage_data in outages:
            # Проверяем, нет ли уже такой записи
            if not ParsedOutage.objects.filter(
                    addresses=outage_data['addresses'],
                    start_date=outage_data['start_date'],
                    end_date=outage_data['end_date']
            ).exists():
                ParsedOutage.objects.create(
                    addresses=outage_data['addresses'],
                    outage_type=outage_data['outage_type'],
                    start_date=outage_data['start_date'],
                    end_date=outage_data['end_date'],
                    raw_data=outage_data['raw_data']
                )


def parse_and_save_outages():
    """Основная функция для парсинга и сохранения данных"""
    parser = VPESParser()
    outages = parser.parse_table()

    if outages:
        parser.save_outages(outages)
        print(f"Успешно сохранено {len(outages)} отключений")
        return len(outages)
    else:
        print("Не удалось получить данные об отключениях")
        return 0