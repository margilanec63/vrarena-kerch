'use strict';

document.documentElement.classList.add('js-ready');

const GAMES_DATA = {
  'warpoint-arena': {
    title: 'WARPOINT ARENA',
    img: 'assets/game-warpoint-arena.jpg',
    badges: ['★ Топ выбор', 'Warpoint', '12+ лет', '2–10 игроков'],
    desc: 'Командный шутер на большой арене со свободным передвижением — по духу это аналог Counter-Strike в виртуальной реальности. Команды сражаются друг против друга, набирают очки за раунды и смотрят общую статистику после каждого матча.',
    features: [
      'Свободное перемещение по арене без проводов',
      'Раундовые PvP-сражения до 10 игроков с итоговой статистикой',
      'Подходит для компаний друзей, турниров и корпоративов'
    ],
    bookingTariff: 'Открытая игра (VR-Арена) — 800 ₽'
  },
  'ws-magicanimals': {
    title: 'Magic Animals',
    img: 'assets/game-ws-magicanimals.jpg',
    badges: ['Детские 6+', '6+ лет', '2–15 игроков'],
    desc: 'Красочная VR-игра в аниме-стилистике для детей и взрослых. Отлично подходит для Дня рождения и семейного отдыха: команда исследует живописные миры, отбивается от врагов и ловит проворных зверят-тануки.',
    features: [
      '10 живописных локаций, 30 зверят и 12 стилизованных аватаров',
      'Автоматическая генерация карт и механика ловушек-тануки',
      'Дружелюбный игровой процесс без жестокости для всей семьи'
    ],
    bookingTariff: 'Открытая игра (VR-Арена) — 800 ₽'
  },
  'ws-family': {
    title: 'Family — 9 мини-игр',
    img: 'assets/game-ws-family.jpg',
    badges: ['Детские 6+', '9 мини-игр', '2–15 игроков'],
    desc: 'Сборник из 9 увлекательных семейных VR-мини-игр для Дней рождения, детских праздников и отдыха с близкими: Весёлая таверна, Шляпохват, Металлоискатель, Командный бой: Корабли, Костры шаманов, Химерион, Поиск рун, Бургеры до небес и Спасение дракончиков.',
    features: [
      'Кулинария и командная работа: Весёлая таверна, Бургеры до небес, Корабли',
      'Приключения и поиск: Поиск рун, Металлоискатель, Спасение дракончиков',
      'Весёлые дуэли и реакция: Шляпохват, Костры шаманов, Химерион'
    ],
    bookingTariff: 'Открытая игра (VR-Арена) — 800 ₽'
  },
  'ws-kids': {
    title: 'Kids — 7 мини-игр',
    img: 'assets/game-ws-kids.jpg',
    badges: ['Детские 6+', '7 мини-игр', '2–15 детей'],
    desc: 'Безопасный развивающий сборник из 7 добрых детских VR-мини-игр с автоматической генерацией локаций: Крабовая вечеринка, Охотники за привидениями, Корми дракончиков, Снежная крепость, Поиск в траве, Норы-молотки и Палитра.',
    features: [
      'Активные игры: Снежная крепость, Норы-молотки и Крабовая вечеринка',
      'Поиск и ловкость: Охотники за привидениями, Поиск в траве (яйца тануки)',
      'Творчество и забота: Палитра (смешивание цветов) и Корми дракончиков'
    ],
    bookingTariff: 'Открытая игра (VR-Арена) — 800 ₽'
  },
  'aw-forts': {
    title: 'Шмутер — 8 версий (Другие миры)',
    img: 'assets/game-aw-forts.jpg',
    badges: ['Другие миры', '8+ лет', '8 версий • 2–15 чел'],
    desc: 'Красочные командные сражения в серии «Шмутер». На выбор доступны все 8 версий арены: Шмутер: Форты, Небоскрёбы, Осада Острова, Кубики, Космическая Битва, Космическая Битва 2, а также PvE-сценарии Вторжение и Анубис.',
    features: [
      'Классические PvP-арены: Форты, Небоскрёбы, Осада Острова и Кубики',
      'Космическая серия: Космическая Битва и Космическая Битва 2',
      'Бои с волнами боссов и захватчиков: Вторжение и Анубис'
    ],
    bookingTariff: 'Открытая игра (VR-Арена) — 800 ₽'
  },
  'aw-kernel': {
    title: 'Кернел — 6 версий (Другие миры)',
    img: 'assets/game-aw-kernel.jpg',
    badges: ['Другие миры', '12+ лет', '6 версий • 2–15 чел'],
    desc: 'Гиперреалистичный тактический PvP-шутер KERNEL на 6 детально проработанных картах с разной вертикальностью и укрытиями: Бункер, Вороны, Сны, Святилище, ледокол «Борей» и Фабрика.',
    features: [
      'Аномальные и закрытые зоны: Бункер, Сны (жёлтые коридоры), Фабрика',
      'Крупные тактические карты: Вороны и руины храма майя в «Святилище»',
      'Ледовая арена на покинутом корабле — «Кернел: Борей»'
    ],
    bookingTariff: 'Открытая игра (VR-Арена) — 800 ₽'
  },
  'aw-sanctum': {
    title: 'Расхитители сокровищ (Другие миры)',
    img: 'assets/game-aw-sanctum.jpg',
    badges: ['Другие миры', '10+ лет', 'PvE • 2–15 чел'],
    desc: 'Экспедиция команды охотников за сокровищами к древнему храму майя в джунглях. Внутри пирамиды скрыты древний артефакт и богатства, защищённые механизмами, ловушками и загадками.',
    features: [
      'Совместное PvE-прохождение со множеством тайников и ловушек',
      'Яркая атмосфера древних руин майя',
      'Командные головоломки для друзей и семейных компаний'
    ],
    bookingTariff: 'Открытая игра (VR-Арена) — 800 ₽'
  },
  'aw-ghost': {
    title: 'Загадочная башня: Охота (Другие миры)',
    img: 'assets/game-aw-ghost.jpg',
    badges: ['Другие миры', '8+ лет', 'PvE • 2–15 чел'],
    desc: 'Команда охотников за привидениями прибывает в заброшенный особняк, наполненный тайнами и потусторонними существами. Исследуйте комнаты башни и освободите дом от призраков.',
    features: [
      'Динамичная и нестрашная охота за привидениями (отлично от 8 лет)',
      'Командное взаимодействие в декорациях загадочного особняка',
      'Отличный выбор для смешанных компаний и праздников'
    ],
    bookingTariff: 'Открытая игра (VR-Арена) — 800 ₽'
  },
  'aw-colony': {
    title: 'Старбейз: Экспедиция (Другие миры)',
    img: 'assets/game-aw-colony.jpg',
    badges: ['Другие миры', '14+ лет', 'Sci-Fi хоррор • 2–15 чел'],
    desc: 'Отряд колонистов прибывает в рамках ротации на станцию глубокого космоса на планете Алекта, но по прибытии команда сталкивается с опасным кошмаром, скрывающимся внутри базы.',
    features: [
      'Напряжённый научно-фантастический хоррор на космической базе',
      'Совместная зачистка отсеков и прикрытие напарников',
      'Максимальный эффект присутствия для любителей острых сюжетов'
    ],
    bookingTariff: 'Открытая игра (VR-Арена) — 800 ₽'
  },
  'aw-safenight': {
    title: 'Ночь Живых Мертвецов (Другие миры)',
    img: 'assets/game-aw-safenight.jpg',
    badges: ['Другие миры', '14+ лет', 'Зомби PvE • 2–15 чел'],
    desc: 'Последствия ядерной катастрофы превратили заражённых существ в кровожадных зомби. Вашему отряду предстоит держать оборону в заражённой зоне и продержаться до прибытия эвакуации.',
    features: [
      'Напряжённые волны зомби и кооперативная оборона периметра',
      'Высокая динамика стрельбы и взаимодействия внутри команды',
      'Для компаний подростков от 14 лет и взрослых'
    ],
    bookingTariff: 'Открытая игра (VR-Арена) — 800 ₽'
  },
  'aw-dance': {
    title: 'Загадочная башня: Танцы — 3 версии (Другие миры)',
    img: 'assets/game-aw-dance.jpg',
    badges: ['Другие миры • 6+ лет', '3 версии', '2–15 игроков'],
    desc: 'Зажигательная танцевальная вечеринка с весёлыми привидениями! Также в серии «Загадочная башня» доступны 3 версии мини-приключений: Танцы, Рыбалка (ловля цветных рыбок на очки) и Шахтёры (испытания в старой шахте).',
    features: [
      'Загадочная башня: Танцы — музыкальный баттл и очки за движения',
      'Загадочная башня: Рыбалка — весёлое соревнование по ловле рыб',
      'Загадочная башня: Шахтёры — задания от духа старой шахты'
    ],
    bookingTariff: 'Открытая игра (VR-Арена) — 800 ₽'
  },
  'aw-starbase': {
    title: 'Старбейз: Рой (Другие миры)',
    img: 'assets/game-aw-starbase.jpg',
    badges: ['Другие миры', '12+ лет', 'PvE • 2–15 чел'],
    desc: 'Космическое PvE-сражение на орбитальной платформе, окружённой неизвестными формами жизни, эволюционировавшими в агрессивный рой. Защитите станцию вместе с командой.',
    features: [
      'Непрерывные волны космического роя со всех направлений',
      'Командное распределение секторов на всей арене',
      'Захватывающие футуристические декорации глубокого космоса'
    ],
    bookingTariff: 'Открытая игра (VR-Арена) — 800 ₽'
  },
  'aw-kernel-sp': {
    title: 'Миссия Выжить (Другие миры)',
    img: 'assets/game-aw-kernel-sp.jpg',
    badges: ['Другие миры', '14+ лет', 'PvE хоррор • 2–15 чел'],
    desc: 'Хардкорный PvE-шутер во вселенной KERNEL: команда сталкивается с жуткими противниками, сложными задачами и атмосферой постоянной опасности.',
    features: [
      'Жёсткое тактическое выживание против опасных существ',
      'Командная слаженность как главное условие победы',
      'Реалистичная графика и напряжённый саунд-дизайн'
    ],
    bookingTariff: 'Открытая игра (VR-Арена) — 800 ₽'
  },
  'aw-tavern': {
    title: 'Таверна (Другие миры)',
    img: 'assets/game-aw-tavern.jpg',
    badges: ['Другие миры • 6+ лет', 'Детская', '2–15 игроков'],
    desc: 'Шумная фэнтези-таверна, где команда юных поваров готовит вкусные блюда, разливает напитки и старается быстро обслужить всех посетителей.',
    features: [
      'Весёлое кооперативное приготовление заказов на время',
      'Дружелюбная мультяшная графика без насилия',
      'Подходит для детских праздников и семейных команд'
    ],
    bookingTariff: 'Открытая игра (VR-Арена) — 800 ₽'
  },
  'aw-harvest': {
    title: 'Урожай (Другие миры)',
    img: 'assets/game-aw-harvest.jpg',
    badges: ['Другие миры • 6+ лет', 'Детская', '2–15 детей'],
    desc: 'На дедушкиной ферме поспел урожай! Соревнуйтесь с друзьями, кто быстрее соберёт спелые ягоды и фрукты в корзинки вместе с забавными питомцами-помощниками.',
    features: [
      'Доброе соревнование на скорость и внимательность для детей 6+',
      'Яркая ферма и интерактивные питомцы с характером',
      'Лёгкое освоение с первых минут даже без опыта в VR'
    ],
    bookingTariff: 'Открытая игра (VR-Арена) — 800 ₽'
  },
  osiris: {
    title: 'VR-Квест «Глубины Осириса»',
    img: 'assets/quest-osiris.jpg',
    video: 'assets/videos/quest-osiris.mp4',
    badges: ['Quest Room', '12+ лет', '2–6 игроков'],
    desc: 'Глубоководная команда Oceanus 5 обнаружила подводный храм Осириса. Игрокам предстоит найти древний артефакт, решить подводные головоломки, пережить встречи с акулами и вернуться до окончания кислорода.',
    features: [
      'Масштабный подводный мир и несколько игровых зон',
      'Командное взаимодействие и роли внутри группы',
      'Полное погружение с сопровождением оператора'
    ],
    bookingTariff: 'Quest Room (VR-Квесты, 2–6 чел) — 1 000 ₽'
  },
  dragon: {
    title: 'VR-Квест «Башня дракона»',
    img: 'assets/quest-dragon.jpg',
    video: 'assets/videos/quest-dragon.mp4',
    badges: ['Quest Room', '10+ лет', '2–6 игроков'],
    desc: 'Средневековая крепость хранит скрытые механизмы и ловушки. Объедините команду, варите магические зелья, разгадывайте загадки и найдите путь на свободу, пока не стали добычей драконов.',
    features: [
      'Сказочная атмосфера фэнтези и средневекового замка',
      'Взаимодействие с интерактивными предметами и ловушками',
      'Отлично подходит для друзей, семей и подростков'
    ],
    bookingTariff: 'Quest Room (VR-Квесты, 2–6 чел) — 1 000 ₽'
  },
  ninja: {
    title: 'VR-Квест «Испытания Ниндзя»',
    img: 'assets/quest-ninja.jpg',
    video: 'assets/videos/quest-ninja.mp4',
    badges: ['Quest Room', '10+ лет', '2–6 игроков'],
    desc: 'Сегодня ваша команда становится настоящими ниндзя. Пройдите испытания боя, скрытности и духа, освойте мечи, сюрикены и магию, а затем встретьтесь с мастером.',
    features: [
      'Семейная динамичная игра для участников разного возраста',
      'Сбалансированная смесь экшена, ловкости и головоломок',
      'Командное прохождение до 6 человек одновременно'
    ],
    bookingTariff: 'Quest Room (VR-Квесты, 2–6 чел) — 1 000 ₽'
  },
  tiberia: {
    title: 'VR-Квест «Космическая станция «Тиберия»»',
    img: 'assets/quest-tiberia.jpg',
    video: 'assets/videos/quest-tiberia.mp4',
    badges: ['Quest Room', '12+ лет', '2–6 игроков'],
    desc: 'До столкновения гигантского метеорита с Землёй остаётся критически мало времени. Команда должна восстановить оборонительную космическую платформу «Тиберия», запустить её системы и уничтожить угрозу.',
    features: [
      'Захватывающий научно-фантастический сюжет на орбите',
      'Высокая концентрация командных задач и таймер спасения',
      'Несколько игровых зон на борту станции'
    ],
    bookingTariff: 'Quest Room (VR-Квесты, 2–6 чел) — 1 000 ₽'
  },
  alien: {
    title: 'VR-Квест «Инопланетная Инфекция»',
    img: 'assets/quest-alien.jpg',
    video: 'assets/videos/quest-alien.mp4',
    badges: ['Quest Room', '12+ лет', '2–6 игроков'],
    desc: 'После тревожных сообщений из леса спасательная команда отправляется на разведку и оказывается в эпицентре инопланетного заражения. Расследуйте аномалию и сдержите угрозу.',
    features: [
      'Сюжетное расследование с динамичными боевыми сценами',
      'Командное прикрытие и распределение задач',
      'Эффектное звуковое и визуальное погружение'
    ],
    bookingTariff: 'Quest Room (VR-Квесты, 2–6 чел) — 1 000 ₽'
  },
  laser: {
    title: 'VR-Квест «Лазерные Роботы»',
    img: 'assets/quest-laser.jpg',
    video: 'assets/videos/quest-laser.mp4',
    badges: ['Quest Room', '10+ лет', '2–6 игроков'],
    desc: 'Боевые роботы сбили корабль команды над мегаполисом. Отражайте лазерные лучи мечами и энергетическими щитами, собирайте кристаллы и удерживайте позицию до прибытия спасения.',
    features: [
      'Активный игровой процесс с мечами и щитами',
      'Высокая динамика и яркие неоновые эффекты',
      'Понятное управление с первых минут игры'
    ],
    bookingTariff: 'Quest Room (VR-Квесты, 2–6 чел) — 1 000 ₽'
  },
  pirates: {
    title: 'VR-Квест «Пиратская Чума»',
    img: 'assets/quest-pirates.jpg',
    video: 'assets/videos/quest-pirates.mp4',
    badges: ['Quest Room', '12+ лет', '2–6 игроков'],
    desc: 'Пиратская команда проклята и постепенно превращается в морских чудовищ. Единственное лекарство спрятано в храме на острове — исследуйте руины, сражайтесь и снимите проклятие.',
    features: [
      'Настоящее морское приключение в декорациях корабля и острова',
      'Сочетание головоломок, поиска пути и командных схваток',
      'Увлекательный сюжет для компаний друзей'
    ],
    bookingTariff: 'Quest Room (VR-Квесты, 2–6 чел) — 1 000 ₽'
  },
  time: {
    title: 'VR-Квест «Парадокс путешествий во времени»',
    img: 'assets/quest-time.jpg',
    video: 'assets/videos/quest-time.mp4',
    badges: ['Quest Room', '10+ лет', '2–6 игроков'],
    desc: 'Доктор Хессенберг украл машину времени и отправил вашу команду в эпоху динозавров. Восстановите путь домой, переживите опасности прошлого и остановите учёного, пока история не изменилась.',
    features: [
      'Путешествие сквозь эпохи и встреча с доисторическим миром',
      'Сбалансированные загадки и активное взаимодействие',
      'Подходит для семейного отдыха и дней рождения'
    ],
    bookingTariff: 'Quest Room (VR-Квесты, 2–6 чел) — 1 000 ₽'
  },
  train: {
    title: 'VR-Квест «Неуправляемый Поезд»',
    img: 'assets/quest-train.jpg',
    video: 'assets/videos/quest-train.mp4',
    badges: ['Quest Room', '12+ лет', '2–6 игроков'],
    desc: 'Бандит захватил поезд и отправил состав на полной скорости. Команде предстоит пробиваться через вагоны, справляться с дронами, обороняться и решить задачи, чтобы остановить локомотив.',
    features: [
      'Динамичное движение по вагонам мчащегося поезда',
      'Боевые столкновения, механизмы и работа в связке',
      'Отличный выбор для любителей остросюжетного экшена'
    ],
    bookingTariff: 'Quest Room (VR-Квесты, 2–6 чел) — 1 000 ₽'
  },
  hospital: {
    title: 'VR-Квест «Больница Ужасов»',
    img: 'assets/quest-hospital.jpg',
    video: 'assets/videos/quest-hospital.mp4',
    badges: ['Quest Room', '16+ лет', '2–6 игроков'],
    desc: 'Напряжённое хоррор-приключение в заброшенной больнице. Команда исследует тёмные этажи и сталкивается с цепочкой пугающих событий; формат рассчитан на более взрослую аудиторию.',
    features: [
      'Мрачная атмосфера заброшенного здания и эффект присутствия',
      'Несколько этажей с загадками и напряжёнными сценами',
      'Строго для любителей острых ощущений (16+)'
    ],
    bookingTariff: 'Quest Room (VR-Квесты, 2–6 чел) — 1 000 ₽'
  }
};

function initScrollReveals() {
  for (const container of document.querySelectorAll('[data-reveal-stagger]')) {
    const items = container.querySelectorAll(':scope > [data-reveal]');
    items.forEach((el, index) => {
      const delay = Math.min(index * 60, 360);
      el.style.setProperty('--stagger-delay', `${delay}ms`);
    });
  }

  const revealTargets = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    for (const el of revealTargets) {
      el.classList.add('is-visible');
    }
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  for (const el of revealTargets) {
    revealObserver.observe(el);
  }
}

function initTaglineReveal() {
  const section = document.getElementById('taglineRevealSection');
  const textEl = section?.querySelector('.tagline-reveal-text');
  if (!section || !textEl) return;

  const fragment = document.createDocumentFragment();
  for (const node of Array.from(textEl.childNodes)) {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = (node.textContent || '').split(/(\s+)/);
      for (const part of parts) {
        if (!part) continue;
        if (/^\s+$/.test(part)) {
          fragment.appendChild(document.createTextNode(' '));
        } else {
          const span = document.createElement('span');
          span.className = 'reveal-word';
          span.textContent = part;
          fragment.appendChild(span);
        }
      }
    } else if (node.nodeName === 'BR') {
      fragment.appendChild(document.createElement('br'));
    } else {
      fragment.appendChild(node.cloneNode(true));
    }
  }
  textEl.replaceChildren(fragment);

  const words = Array.from(textEl.querySelectorAll('.reveal-word'));
  if (words.length === 0) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) {
    for (const word of words) {
      word.classList.add('is-lit');
    }
    return;
  }

  let isInView = false;
  let rafId = 0;

  const updateWordStates = () => {
    rafId = 0;
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const startY = vh * 0.85;
    const endY = vh * 0.3;
    const rawProgress = (startY - rect.top) / Math.max(startY - endY, 1);
    const progress = Math.max(0, Math.min(1, rawProgress));
    const litCount = Math.round(progress * words.length);

    words.forEach((word, index) => {
      if (index < litCount) {
        word.classList.add('is-lit');
      }
    });
  };

  const onScroll = () => {
    if (!isInView || rafId) return;
    rafId = window.requestAnimationFrame(updateWordStates);
  };

  const taglineObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        isInView = entry.isIntersecting;
        if (isInView) {
          updateWordStates();
        }
      }
    },
    { threshold: 0, rootMargin: '120px 0px' }
  );

  taglineObserver.observe(section);
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initActiveNavObserver() {
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  if (navLinks.length === 0 || !('IntersectionObserver' in window)) return;

  const sectionMap = new Map();
  for (const link of navLinks) {
    const id = link.getAttribute('href')?.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (target) {
      sectionMap.set(target, link);
    }
  }

  const setActiveLink = (activeLink) => {
    for (const link of navLinks) {
      const isMatch = link === activeLink;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  const navObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const matchedLink = sectionMap.get(entry.target);
        if (matchedLink) {
          setActiveLink(matchedLink);
        }
      }
    },
    { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
  );

  for (const section of sectionMap.keys()) {
    navObserver.observe(section);
  }
}

function initHeroVideo() {
  const hero = document.querySelector('.hero');
  const video = document.getElementById('heroBgVideo');
  const toggleBtn = document.getElementById('heroMotionToggle');
  if (!hero || !video || !toggleBtn) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let userPaused = prefersReduced;

  const syncUI = (playing) => {
    hero.classList.toggle('is-motion-paused', !playing);
    toggleBtn.textContent = playing ? 'Пауза видео' : 'Включить видео';
  };

  if (prefersReduced) {
    video.pause();
    syncUI(false);
  } else {
    syncUI(true);
  }

  toggleBtn.addEventListener('click', () => {
    if (userPaused || video.paused) {
      userPaused = false;
      syncUI(true);
      video.play().catch(() => {});
    } else {
      userPaused = true;
      video.pause();
      syncUI(false);
    }
  });

  if ('IntersectionObserver' in window) {
    const heroObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!userPaused) {
              video.play().catch(() => {});
            }
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0 }
    );
    heroObserver.observe(hero);
  }
}

function initContactsVideo() {
  const section = document.getElementById('contacts');
  const video = document.getElementById('contactsBgVideo');
  if (!section || !video) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    video.pause();
    return;
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      { rootMargin: '250px 0px', threshold: 0 }
    );
    observer.observe(section);
  } else {
    video.play().catch(() => {});
  }
}

function initSpotlightGrids() {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reducedMotion) return;

  for (const section of document.querySelectorAll('.has-spotlight')) {
    let rafId = 0;
    let lastX = 0;
    let lastY = 0;

    const updateVars = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      section.style.setProperty('--mx', `${Math.round(lastX - rect.left)}px`);
      section.style.setProperty('--my', `${Math.round(lastY - rect.top)}px`);
    };

    section.addEventListener('pointermove', (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateVars);
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('yearNow');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  initHeroVideo();
  initContactsVideo();
  initSpotlightGrids();
  initScrollReveals();
  initTaglineReveal();
  initActiveNavObserver();

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dialog)) {
          dialog.close();
        }
        pressedOutside = false;
      });
    }
  }

  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
    });
  }

  for (const btn of document.querySelectorAll('[data-close-dialog]')) {
    btn.addEventListener('click', () => {
      const dialogId = btn.getAttribute('data-close-dialog');
      const dialog = dialogId ? document.getElementById(dialogId) : null;
      dialog?.close();
    });
  }

  for (const trigger of document.querySelectorAll('[data-open-dialog]')) {
    trigger.addEventListener('click', () => {
      const dialogId = trigger.getAttribute('data-open-dialog');
      const dialog = dialogId ? document.getElementById(dialogId) : null;
      dialog?.showModal();
    });
  }

  const mobileNavDialog = document.getElementById('mobileNavDialog');
  const openMobileNavBtn = document.getElementById('openMobileNavBtn');

  const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');
  mobileNavLinks.forEach((link, index) => {
    link.style.setProperty('--nav-index', String(Math.min(index, 5)));
  });

  openMobileNavBtn?.addEventListener('click', () => {
    if (!mobileNavDialog) return;
    mobileNavDialog.showModal();
    openMobileNavBtn.setAttribute('aria-expanded', 'true');
    openMobileNavBtn.classList.add('is-open');
  });

  mobileNavDialog?.addEventListener('close', () => {
    openMobileNavBtn?.setAttribute('aria-expanded', 'false');
    openMobileNavBtn?.classList.remove('is-open');
  });

  for (const link of document.querySelectorAll('[data-mobile-link]')) {
    link.addEventListener('click', () => {
      mobileNavDialog?.close();
    });
  }

  const VISIBLE_GAMES_LIMIT = 3;
  const gamesGrid = document.getElementById('gamesGrid');
  const gamesExtraWrap = document.getElementById('gamesExtraWrap');
  const gamesExtraGrid = document.getElementById('gamesExtraGrid');
  const gamesToggleBar = document.getElementById('gamesToggleBar');
  const gamesToggleBtn = document.getElementById('gamesToggleBtn');
  const gamesToggleLabel = gamesToggleBtn?.querySelector('.games-toggle-label');
  const gamesToggleCount = document.getElementById('gamesToggleCount');
  const STEAM_VISIBLE_LIMIT = 12;
  const steamLibraryPanel = document.getElementById('steamLibraryPanel');
  const steamSearchInput = document.getElementById('steamSearchInput');
  const steamMatchCount = document.getElementById('steamMatchCount');
  const steamEmpty = document.getElementById('steamEmpty');
  const steamMoreBar = document.getElementById('steamMoreBar');
  const steamMoreBtn = document.getElementById('steamMoreBtn');
  const steamMoreLabel = steamMoreBtn?.querySelector('.steam-more-label');
  const steamMoreCount = document.getElementById('steamMoreCount');
  const steamGenreButtons = document.querySelectorAll('[data-steam-genre]');
  const steamItems = steamLibraryPanel
    ? Array.from(steamLibraryPanel.querySelectorAll('.steam-item'))
    : [];
  const filterButtons = document.querySelectorAll('.filter-btn');
  const allGameCards = gamesGrid ? Array.from(gamesGrid.querySelectorAll('.game-card')) : [];

  let activeCategory = 'all';
  let isCatalogExpanded = false;
  let activeSteamGenre = 'all';
  let isSteamExpanded = false;

  const filterSteamLibrary = () => {
    if (!steamLibraryPanel) return;
    const query = (steamSearchInput?.value || '').trim().toLowerCase();
    const isDefaultAllView = activeSteamGenre === 'all' && !query;
    let matchedCount = 0;
    let visibleCount = 0;

    for (const item of steamItems) {
      const genre = item.getAttribute('data-steam-genre') || '';
      const searchText = (
        (item.getAttribute('data-steam-title') || '') +
        ' ' +
        (item.textContent || '')
      ).toLowerCase();
      const matchesGenre = activeSteamGenre === 'all' || genre === activeSteamGenre;
      const matchesQuery = !query || searchText.includes(query);
      const matched = matchesGenre && matchesQuery;

      if (matched) matchedCount++;

      const withinLimit = !isDefaultAllView || isSteamExpanded || matchedCount <= STEAM_VISIBLE_LIMIT;
      const show = matched && withinLimit;
      item.hidden = !show;
      if (show) visibleCount++;
    }

    if (steamMatchCount) {
      steamMatchCount.textContent = `Показано: ${visibleCount} из ${steamItems.length}`;
    }
    if (steamEmpty) {
      steamEmpty.hidden = matchedCount > 0;
    }

    if (steamMoreBar && steamMoreBtn) {
      const hasOverflow = isDefaultAllView && matchedCount > STEAM_VISIBLE_LIMIT;
      steamMoreBar.hidden = !hasOverflow;
      if (hasOverflow) {
        const remaining = matchedCount - STEAM_VISIBLE_LIMIT;
        steamMoreBtn.setAttribute('aria-expanded', String(isSteamExpanded));
        if (steamMoreLabel) {
          steamMoreLabel.textContent = isSteamExpanded
            ? 'Свернуть список Steam VR'
            : 'Показать все игры Steam VR';
        }
        if (steamMoreCount) {
          steamMoreCount.textContent = isSteamExpanded ? `−${remaining}` : `+${remaining}`;
        }
      }
    }
  };

  steamSearchInput?.addEventListener('input', () => {
    isSteamExpanded = false;
    filterSteamLibrary();
  });

  steamMoreBtn?.addEventListener('click', () => {
    isSteamExpanded = !isSteamExpanded;
    filterSteamLibrary();
    if (!isSteamExpanded && steamLibraryPanel) {
      const top = steamLibraryPanel.getBoundingClientRect().top + window.scrollY - 120;
      if (top < window.scrollY) {
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
    }
  });

  for (const genreBtn of steamGenreButtons) {
    genreBtn.addEventListener('click', () => {
      activeSteamGenre = genreBtn.getAttribute('data-steam-genre') || 'all';
      isSteamExpanded = false;
      for (const b of steamGenreButtons) {
        b.setAttribute('aria-pressed', String(b === genreBtn));
      }
      filterSteamLibrary();
    });
  }

  for (const btn of filterButtons) {
    btn.addEventListener('click', () => {
      if (btn.getAttribute('data-filter') === 'steam') {
        isSteamExpanded = false;
      }
    });
  }

  const renderCatalog = (category, expanded) => {
    if (!gamesGrid || !gamesExtraGrid || !gamesExtraWrap || !gamesToggleBar || !gamesToggleBtn) {
      return;
    }

    if (category === 'steam' && steamLibraryPanel) {
      gamesGrid.hidden = true;
      gamesExtraWrap.hidden = true;
      gamesExtraWrap.classList.remove('is-open');
      gamesExtraWrap.setAttribute('aria-hidden', 'true');
      gamesExtraWrap.inert = true;
      gamesToggleBar.hidden = true;
      steamLibraryPanel.hidden = false;
      filterSteamLibrary();
      return;
    }

    if (steamLibraryPanel) {
      steamLibraryPanel.hidden = true;
    }
    gamesGrid.hidden = false;
    gamesExtraWrap.hidden = false;

    const matching = [];
    const nonMatching = [];

    for (const card of allGameCards) {
      const cardCategories = (card.getAttribute('data-category') || '')
        .split(/\s+/)
        .filter(Boolean);
      if (category === 'all' || cardCategories.includes(category)) {
        matching.push(card);
      } else {
        nonMatching.push(card);
      }
    }

    const primary = matching.slice(0, VISIBLE_GAMES_LIMIT);
    const extra = matching.slice(VISIBLE_GAMES_LIMIT);

    const primaryFrag = document.createDocumentFragment();
    primary.forEach((card, index) => {
      card.hidden = false;
      card.style.setProperty('--stagger-delay', `${Math.min(index * 60, 360)}ms`);
      card.style.removeProperty('--extra-index');
      if (expanded || category !== 'all') {
        card.classList.add('is-visible');
      }
      primaryFrag.appendChild(card);
    });
    gamesGrid.replaceChildren(primaryFrag);

    const extraFrag = document.createDocumentFragment();
    extra.forEach((card, index) => {
      card.hidden = false;
      card.classList.add('is-visible');
      card.style.setProperty('--extra-index', String(Math.min(index, 6)));
      extraFrag.appendChild(card);
    });
    for (const card of nonMatching) {
      card.hidden = true;
      card.style.removeProperty('--extra-index');
      extraFrag.appendChild(card);
    }
    gamesExtraGrid.replaceChildren(extraFrag);

    const hasExtra = extra.length > 0;
    const effectiveExpanded = hasExtra && expanded;

    gamesToggleBar.hidden = !hasExtra;
    gamesExtraWrap.classList.toggle('is-open', effectiveExpanded);
    gamesExtraWrap.setAttribute('aria-hidden', String(!effectiveExpanded));
    gamesExtraWrap.inert = !effectiveExpanded;
    gamesToggleBtn.setAttribute('aria-expanded', String(effectiveExpanded));

    if (gamesToggleLabel) {
      gamesToggleLabel.textContent = effectiveExpanded ? 'Свернуть каталог' : 'Развернуть все игры';
    }
    if (gamesToggleCount) {
      gamesToggleCount.textContent = `+${extra.length}`;
      gamesToggleCount.hidden = !hasExtra || effectiveExpanded;
    }
  };

  renderCatalog(activeCategory, isCatalogExpanded);

  for (const btn of filterButtons) {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-filter') || 'all';
      isCatalogExpanded = false;

      for (const b of filterButtons) {
        b.setAttribute('aria-pressed', String(b === btn));
      }

      renderCatalog(activeCategory, isCatalogExpanded);
    });
  }

  gamesToggleBtn?.addEventListener('click', () => {
    const wasExpanded = isCatalogExpanded;
    let collapseTargetY = null;

    if (wasExpanded) {
      const gamesSection = document.getElementById('games');
      const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height || 76;
      const primaryBottomY = gamesGrid.getBoundingClientRect().bottom + window.scrollY;
      const toggleHeight = gamesToggleBar.getBoundingClientRect().height || 48;
      const collapsedBarBottomY = primaryBottomY + 28 + toggleHeight;
      const minTargetY = gamesSection
        ? Math.max(0, gamesSection.getBoundingClientRect().top + window.scrollY - headerHeight - 12)
        : 0;
      collapseTargetY = Math.max(minTargetY, collapsedBarBottomY - window.innerHeight + 80);
    }

    isCatalogExpanded = !isCatalogExpanded;
    renderCatalog(activeCategory, isCatalogExpanded);

    if (collapseTargetY !== null && window.scrollY > collapseTargetY) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: collapseTargetY,
        behavior: prefersReduced ? 'auto' : 'smooth'
      });
    }
  });

  const tabButtons = Array.from(document.querySelectorAll('.tab-btn[role="tab"]'));
  const tabPanels = document.querySelectorAll('.event-panel[role="tabpanel"]');

  const activateTab = (targetTab, shouldFocus = false) => {
    const targetPanelId = targetTab.getAttribute('aria-controls');

    for (const t of tabButtons) {
      const isSelected = t === targetTab;
      t.setAttribute('aria-selected', String(isSelected));
      t.setAttribute('tabindex', isSelected ? '0' : '-1');
    }

    for (const panel of tabPanels) {
      panel.hidden = panel.id !== targetPanelId;
    }

    if (shouldFocus) {
      targetTab.focus();
    }
  };

  tabButtons.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (e) => {
      let nextIndex = -1;
      if (e.key === 'ArrowRight') {
        nextIndex = (index + 1) % tabButtons.length;
      } else if (e.key === 'ArrowLeft') {
        nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      } else if (e.key === 'Home') {
        nextIndex = 0;
      } else if (e.key === 'End') {
        nextIndex = tabButtons.length - 1;
      }
      if (nextIndex !== -1) {
        e.preventDefault();
        activateTab(tabButtons[nextIndex], true);
      }
    });
  });

  const bookingModal = document.getElementById('bookingModal');
  const bookingTopicWrap = document.getElementById('bookingTopicWrap');
  const bookingTopic = document.getElementById('bookingTopic');

  const openBooking = (tariffName) => {
    if (!bookingModal) return;
    if (mobileNavDialog?.open) {
      mobileNavDialog.close();
    }
    if (bookingTopicWrap && bookingTopic) {
      if (tariffName) {
        bookingTopic.textContent = tariffName;
        bookingTopicWrap.hidden = false;
      } else {
        bookingTopicWrap.hidden = true;
      }
    }
    bookingModal.showModal();
  };

  for (const trigger of document.querySelectorAll('[data-open-booking]')) {
    trigger.addEventListener('click', () => {
      const tariff = trigger.getAttribute('data-open-booking');
      openBooking(tariff);
    });
  }

  const gameModal = document.getElementById('gameModal');
  const gameModalTitle = document.getElementById('gameModalTitle');
  const gameModalImg = document.getElementById('gameModalImg');
  const gameModalVideo = document.getElementById('gameModalVideo');
  const gameModalPlayBtn = document.getElementById('gameModalPlayBtn');
  const gameModalMeta = document.getElementById('gameModalMeta');
  const gameModalDesc = document.getElementById('gameModalDesc');
  const gameModalFeatures = document.getElementById('gameModalFeatures');
  const gameModalBookBtn = document.getElementById('gameModalBookBtn');
  let activeGameTariff = '';

  const stopGameVideo = () => {
    if (!gameModalVideo) return;
    gameModalVideo.pause();
    gameModalVideo.currentTime = 0;
    gameModalVideo.removeAttribute('src');
    gameModalVideo.removeAttribute('poster');
    gameModalVideo.load();
    if (gameModalPlayBtn) {
      gameModalPlayBtn.hidden = true;
    }
  };

  for (const btn of document.querySelectorAll('[data-game-id]')) {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-game-id');
      const data = id ? GAMES_DATA[id] : null;
      if (!data || !gameModal) return;

      stopGameVideo();

      if (gameModalTitle) gameModalTitle.textContent = data.title;
      if (data.video && gameModalVideo) {
        if (gameModalImg) {
          gameModalImg.hidden = true;
          gameModalImg.removeAttribute('src');
          gameModalImg.alt = '';
        }
        gameModalVideo.hidden = false;
        gameModalVideo.poster = data.img;
        gameModalVideo.src = data.video;
        if (gameModalPlayBtn) {
          gameModalPlayBtn.hidden = false;
          gameModalPlayBtn.setAttribute('aria-label', `Смотреть трейлер: ${data.title}`);
        }
      } else {
        if (gameModalVideo) {
          gameModalVideo.hidden = true;
        }
        if (gameModalPlayBtn) {
          gameModalPlayBtn.hidden = true;
        }
        if (gameModalImg) {
          gameModalImg.hidden = false;
          gameModalImg.src = data.img;
          gameModalImg.alt = data.title;
        }
      }
      if (gameModalMeta) {
        gameModalMeta.replaceChildren(
          ...data.badges.map((badgeText) => {
            const span = document.createElement('span');
            span.className = 'meta-tag';
            span.textContent = badgeText;
            return span;
          })
        );
      }
      if (gameModalDesc) gameModalDesc.textContent = data.desc;
      if (gameModalFeatures) {
        gameModalFeatures.replaceChildren(
          ...data.features.map((feat) => {
            const li = document.createElement('li');
            li.textContent = feat;
            return li;
          })
        );
      }
      activeGameTariff = data.bookingTariff;
      gameModal.showModal();
    });
  }

  gameModalPlayBtn?.addEventListener('click', () => {
    if (!gameModalVideo) return;
    gameModalPlayBtn.hidden = true;
    gameModalVideo.play().catch(() => {
      gameModalPlayBtn.hidden = false;
    });
  });

  gameModalVideo?.addEventListener('play', () => {
    if (gameModalPlayBtn) {
      gameModalPlayBtn.hidden = true;
    }
  });

  gameModal?.addEventListener('close', stopGameVideo);

  gameModalBookBtn?.addEventListener('click', () => {
    gameModal?.close();
    openBooking(activeGameTariff);
  });

  const yandexMapFrame = document.getElementById('yandexMapFrame');
  const entrancePhotoPane = document.getElementById('entrancePhotoPane');
  const mapSwitchBtns = document.querySelectorAll('[data-map-view]');

  for (const btn of mapSwitchBtns) {
    btn.addEventListener('click', () => {
      const view = btn.getAttribute('data-map-view');
      const showPhoto = view === 'photo';
      for (const b of mapSwitchBtns) {
        b.setAttribute('aria-pressed', String(b === btn));
      }
      if (yandexMapFrame) {
        yandexMapFrame.hidden = showPhoto;
      }
      if (entrancePhotoPane) {
        entrancePhotoPane.hidden = !showPhoto;
      }
    });
  }
});
