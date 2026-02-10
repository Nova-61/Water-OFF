export function formatDate(dateString) {
  if (!dateString) return 'N/A';
  
  const date = new Date(dateString);
  const now = new Date();
  
  const dateObj = {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
    hours: date.getHours().toString().padStart(2, '0'),
    minutes: date.getMinutes().toString().padStart(2, '0'),
  };
  
  const monthNames = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
  ];
  
  const formattedDate = `${dateObj.day} ${monthNames[dateObj.month - 1]} ${dateObj.year} ${dateObj.hours}:${dateObj.minutes}`;
  
  return formattedDate;
}

export function getStatusLabel(status) {
  const labels = {
    planned: 'Запланировано',
    in_progress: 'В процессе',
    completed: 'Завершено',
    cancelled: 'Отменено',
  };
  return labels[status] || status;
}

export function getTypeLabel(type) {
  const labels = {
    hot_water: 'Горячая вода',
    cold_water: 'Холодная вода',
    electricity: 'Электричество',
    heating: 'Отопление',
  };
  return labels[type] || type;
}

export function getProblemLabel(problem) {
  const labels = {
    no_hot_water: 'Нет горячей воды',
    no_water: 'Нет воды',
    no_electricity: 'Нет электричества',
    no_heating: 'Нет отопления',
  };
  return labels[problem] || problem;
}
