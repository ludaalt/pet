export const getCurrentDate = (date: number) => {
  console.log(date);
  const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  const timeFormatter = new Intl.DateTimeFormat('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  const [day, month, year] = dateFormatter.format(new Date(date)).split('.');
  const time = timeFormatter.format(new Date(date));

  return `${day}.${month}.${year} ${time}`;
};



