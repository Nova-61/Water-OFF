from celery import shared_task
from .parser import parse_and_save_outages
from django.utils import timezone
import logging

logger = logging.getLogger(__name__)


@shared_task
def parse_outages_daily():
    """Ежедневная задача для парсинга отключений в 17:30"""
    logger.info("Запуск ежедневного парсинга отключений")

    try:
        count = parse_and_save_outages()
        logger.info(f"Парсинг завершен. Сохранено {count} отключений")
        return count
    except Exception as e:
        logger.error(f"Ошибка при парсинге: {e}")
        return 0