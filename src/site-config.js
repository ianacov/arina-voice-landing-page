// Все данные сайта, которые могут меняться, — в одном месте.
// Значения подставляются в index.html при сборке (см. vite.config.js):
// в разметке они записаны как {{ путь.к.значению }}.
//
// Пустая строка в ссылке = назначение ещё не известно. Такая ссылка
// собирается с пометкой data-todo, а сборка выводит предупреждение.

export const site = {
  url: '', // [НУЖНО ОТ КЛИЕНТА: домен сайта, нужен для og:url и og:image]
  year: 2026,

  links: {
    // Telegram-канал. Ведут «Telegram канал» в контактах и «Telegram» в подвале.
    telegram: 'https://t.me/travelling_voice',
    // Личный чат с Ариной в Telegram (директ). Ведут «Написать в директ»
    // в контактах.
    direct: 'https://t.me/arinalyna',
    // Ведёт «Instagram» в подвале.
    instagram: 'https://www.instagram.com/arina_pro_golos/',
  },

  // Аудио для блока «Послушайте мой голос» (mp3 или m4a).
  audio: {
    src: '', // [НУЖНО ОТ КЛИЕНТА: аудиозапись голоса]
  },

  // Видео для блока «Фрагменты уроков», по порядку карточек.
  // type: 'mp4' (собственный файл H.264) или 'iframe' (VK Видео / Rutube embed).
  lessons: [
    { type: 'mp4', src: '' }, // [НУЖНО ОТ КЛИЕНТА: фрагмент урока 1]
    { type: 'mp4', src: '' }, // [НУЖНО ОТ КЛИЕНТА: фрагмент урока 2]
    { type: 'mp4', src: '' }, // [НУЖНО ОТ КЛИЕНТА: фрагмент урока 3]
  ],

  // Цены форматов — от клиента. more — куда ведёт кнопка «Подробнее».
  formats: {
    consultation: { price: '2 500 ₽', more: '#contacts' },
    sessions: { online: '3 000 ₽', studio: '4 000 ₽', more: '#contacts' },
    basic: { online: '11 000 ₽', studio: '15 000 ₽', more: '#contacts' },
    intensive: { price: '30 000 ₽', more: '#contacts' },
    premium: { price: '55 000 ₽', more: '#contacts' },
  },

  course: {
    start: '25 ноября',
    // Тарифы — от клиента
    tariffs: {
      basic: '10 000 ₽',
      individual: '13 000 ₽',
    },
  },
};
