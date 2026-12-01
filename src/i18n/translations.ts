import { Lang, TimezoneOption } from '../types';

export interface Translations {
  brand: string;
  nav: {
    calendar: string;
    rewards: string;
    notifications: string;
    profile: string;
  };
  hero: {
    eventLabel: string;
    title: string;
    subtitle: string;
    storeWindowLabel: string;
    activeNow: string;
    nextStartsIn: string;
    endsIn: string;
    campaignFinished: string;
    storeClosesIn: string;
    watchTwitch: string;
    officialPage: string;
    collectedTokens: string;
    availableBalance: string;
    spentTokens: string;
    remainingPossible: string;
    ofMax: string;
    periodsCompleted: string;
    wishlistProgress: string;
    inGamePath: string;
  };
  calendar: {
    sectionTitle: string;
    sectionSubtitle: string;
    filters: {
      all: string;
      live: string;
      upcoming: string;
      claimed: string;
      unclaimed: string;
    };
    addCustomPeriod: string;
    exportIcs: string;
    status: {
      live: string;
      upcoming: string;
      ended: string;
    };
    kind: {
      weekday: string;
      weekend: string;
      mission: string;
    };
    weekLabel: string;
    tokensUnit: string;
    markAllClaimed: string;
    unmarkAll: string;
    fullyClaimed: string;
    partialClaimed: string;
    reminderOn: string;
    reminderMuted: string;
    watchTime: string;
    combatMission: string;
    openStream: string;
    deleteCustom: string;
    emptyFilter: string;
    resetFilter: string;
    customModal: {
      title: string;
      nameLabel: string;
      namePlaceholder: string;
      startLabel: string;
      endLabel: string;
      tokensLabel: string;
      watchLabel: string;
      save: string;
      cancel: string;
    };
  };
  rewards: {
    sectionTitle: string;
    sectionSubtitle: string;
    inGameNote: string;
    categories: {
      all: string;
      vehicles: string;
      styles: string;
      commanders: string;
      supplies: string;
      wishlist: string;
    };
    summary: {
      availableToSpend: string;
      wishlistCost: string;
      tokensShortfall: string;
      enoughTokens: string;
      redeemedCount: string;
      forecastPrefix: string;
      forecastReady: string;
      forecastNeedMore: string;
    };
    costLabel: string;
    limitLabel: string;
    redeemedLabel: string;
    addToWishlist: string;
    inWishlist: string;
    redeemOne: string;
    undoRedeem: string;
    maxReached: string;
    needMoreTokens: string;
    emptyWishlist: string;
    showAllRewards: string;
  };
  notifications: {
    sectionTitle: string;
    sectionSubtitle: string;
    permissionTitle: string;
    permissionDesc: string;
    statusGranted: string;
    statusDenied: string;
    statusDefault: string;
    statusUnsupported: string;
    enablePushBtn: string;
    testPushBtn: string;
    testPushSent: string;
    iframeHint: string;
    leadTimeTitle: string;
    leadTimeDesc: string;
    leadOptions: {
      atStart: string;
      min15: string;
      hour1: string;
      day1: string;
    };
    soundLabel: string;
    soundDesc: string;
    storeCloseLabel: string;
    storeCloseDesc: string;
    bulkTitle: string;
    enableAllBtn: string;
    muteAllBtn: string;
    upcomingQueueTitle: string;
    noUpcoming: string;
    historyTitle: string;
    clearHistory: string;
    markAllRead: string;
    noHistory: string;
    channelPush: string;
    channelInApp: string;
    testAlertTitle: string;
    testAlertBody: string;
    periodStartTitle: string;
    periodStartBody: string;
    periodSoonTitle: string;
    periodSoonBody: string;
  };
  profile: {
    sectionTitle: string;
    sectionSubtitle: string;
    languageTitle: string;
    languageDesc: string;
    accountTitle: string;
    nicknameLabel: string;
    nicknamePlaceholder: string;
    serverLabel: string;
    twitchLinkedLabel: string;
    twitchLinkedDesc: string;
    timezoneLabel: string;
    timezoneLocal: string;
    visualTitle: string;
    snowLabel: string;
    snowOff: string;
    snowGentle: string;
    snowBlizzard: string;
    dataTitle: string;
    exportJson: string;
    importJson: string;
    importSuccess: string;
    importError: string;
    resetTitle: string;
    resetBtn: string;
    resetConfirm: string;
    resetCancel: string;
    quickLangLabel: string;
    savedIndicator: string;
  };
  time: {
    d: string;
    h: string;
    m: string;
    s: string;
  };
  footer: {
    disclaimer: string;
    sourceLink: string;
  };
}

export const TRANSLATIONS: Record<Lang, Translations> = {
  ru: {
    brand: 'Festive Drops · 2026',
    nav: {
      calendar: 'Календарь',
      rewards: 'Награды',
      notifications: 'Уведомления',
      profile: 'Профиль',
    },
    hero: {
      eventLabel: 'World of Tanks · Магазин праздничных жетонов · Зима 2026',
      title: 'Календарь трансляций и трекер жетонов',
      subtitle:
        'Отмечайте полученные периоды Twitch Drops, получайте push-напоминания о старте новых волн и планируйте обмен наград в «Поставках из тыла».',
      storeWindowLabel: 'Магазин открыт: 30 нояб. 2026 — 18 янв. 2027',
      activeNow: 'Идёт сейчас',
      nextStartsIn: 'Следующий период через',
      endsIn: 'До конца текущего периода',
      campaignFinished: 'Трансляции завершены · Успейте потратить жетоны',
      storeClosesIn: 'Закрытие магазина через',
      watchTwitch: 'Открыть Twitch Drops',
      officialPage: 'Официальный календарь',
      collectedTokens: 'Собрано жетонов',
      availableBalance: 'Доступно к трате',
      spentTokens: 'Потрачено в магазине',
      remainingPossible: 'Ещё можно получить',
      ofMax: 'из',
      periodsCompleted: 'Периодов закрыто',
      wishlistProgress: 'Цель списка желаний',
      inGamePath: 'В игре: Ангар → Склад → Поставки из тыла',
    },
    calendar: {
      sectionTitle: 'Расписание периодов трансляций',
      sectionSubtitle:
        '6 недель Twitch Drops (до 120 жетонов) + особая боевая задача (+5 жетонов). Кликайте этапы просмотра или отмечайте весь период сразу.',
      filters: {
        all: 'Все периоды',
        live: 'Активные',
        upcoming: 'Предстоящие',
        claimed: 'Полученные',
        unclaimed: 'Не отмеченные',
      },
      addCustomPeriod: 'Добавить период',
      exportIcs: 'Экспорт в .ICS',
      status: {
        live: 'В эфире',
        upcoming: 'Скоро',
        ended: 'Завершён',
      },
      kind: {
        weekday: 'Будни',
        weekend: 'Выходные',
        mission: 'Боевая задача',
      },
      weekLabel: 'Неделя',
      tokensUnit: 'жет.',
      markAllClaimed: 'Отметить весь период',
      unmarkAll: 'Снять отметки',
      fullyClaimed: 'Получено полностью',
      partialClaimed: 'Частично получено',
      reminderOn: 'Напоминание вкл.',
      reminderMuted: 'Напоминание откл.',
      watchTime: 'мин просмотра',
      combatMission: 'Боевая задача в игре',
      openStream: 'Смотреть на Twitch',
      deleteCustom: 'Удалить',
      emptyFilter: 'По выбранному фильтру периодов нет.',
      resetFilter: 'Показать все периоды',
      customModal: {
        title: 'Добавить дополнительный период трансляций',
        nameLabel: 'Название периода',
        namePlaceholder: 'Например: Бонусный стрим разработчиков',
        startLabel: 'Начало (локальное время)',
        endLabel: 'Окончание (локальное время)',
        tokensLabel: 'Количество жетонов',
        watchLabel: 'Время просмотра (минут)',
        save: 'Сохранить период',
        cancel: 'Отмена',
      },
    },
    rewards: {
      sectionTitle: 'Магазин наград и планировщик',
      sectionSubtitle:
        'Добавляйте желанные предметы в список целей, отмечайте уже выкупленные награды и следите за точным балансом жетонов.',
      inGameNote: 'Обмен в игре доступен до 18 января 2027, 09:00 UTC (Склад → Поставки из тыла)',
      categories: {
        all: 'Все награды',
        vehicles: 'Техника',
        styles: '2D-стили',
        commanders: 'Командиры',
        supplies: 'Снабжение и Премиум',
        wishlist: 'Избранное',
      },
      summary: {
        availableToSpend: 'Свободный баланс',
        wishlistCost: 'Сумма избранного',
        tokensShortfall: 'Не хватает на цели',
        enoughTokens: 'Хватает на все цели',
        redeemedCount: 'Выкуплено предметов',
        forecastPrefix: 'Прогноз:',
        forecastReady: 'Все цели уже доступны к обмену',
        forecastNeedMore: 'Нужно закрыть ещё периодов:',
      },
      costLabel: 'Стоимость',
      limitLabel: 'Лимит',
      redeemedLabel: 'Получено',
      addToWishlist: 'В цели',
      inWishlist: 'В целях',
      redeemOne: 'Отметить выкуп',
      undoRedeem: 'Отменить выкуп',
      maxReached: 'Лимит исчерпан',
      needMoreTokens: 'Недостаточно жетонов',
      emptyWishlist: 'Вы пока не добавили награды в список целей.',
      showAllRewards: 'Перейти ко всем наградам',
    },
    notifications: {
      sectionTitle: 'Центр Push-уведомлений',
      sectionSubtitle:
        'Автоматические системные и внутриприложенческие напоминания о старте новых периодов Twitch Drops и закрытии магазина.',
      permissionTitle: 'Системные Push-уведомления браузера',
      permissionDesc:
        'Использует Service Worker и Web Notifications API для мгновенного оповещения, даже если вкладка свёрнута.',
      statusGranted: 'Разрешены в браузере',
      statusDenied: 'Заблокированы в браузере',
      statusDefault: 'Ожидают разрешения',
      statusUnsupported: 'Режим встроенных уведомлений',
      enablePushBtn: 'Включить Push-уведомления',
      testPushBtn: 'Отправить тестовый Push',
      testPushSent: 'Тестовое уведомление отправлено',
      iframeHint:
        'Если браузер ограничивает системные уведомления во встроенном окне, приложение автоматически дублирует все напоминания неоновым баннером и звуковым сигналом.',
      leadTimeTitle: 'Когда присылать напоминания',
      leadTimeDesc: 'Выберите одно или несколько временных окон до старта каждого периода.',
      leadOptions: {
        atStart: 'В момент старта периода',
        min15: 'За 15 минут до начала',
        hour1: 'За 1 час до начала',
        day1: 'За 24 часа до начала',
      },
      soundLabel: 'Звуковой сигнал напоминаний',
      soundDesc: 'Мягкий кристаллический сигнал при появлении нового уведомления.',
      storeCloseLabel: 'Предупреждение о закрытии магазина',
      storeCloseDesc: 'Напомнить за 48 часов до 18 января 2027 (09:00 UTC), чтобы не сгорели жетоны.',
      bulkTitle: 'Управление периодами',
      enableAllBtn: 'Включить для всех',
      muteAllBtn: 'Отключить все',
      upcomingQueueTitle: 'Запланированные напоминания',
      noUpcoming: 'Нет активных предстоящих напоминаний.',
      historyTitle: 'Журнал уведомлений',
      clearHistory: 'Очистить журнал',
      markAllRead: 'Прочитать все',
      noHistory: 'Журнал пока пуст. Отправьте тестовый Push, чтобы проверить доставку.',
      channelPush: 'Системный Push',
      channelInApp: 'Внутри приложения',
      testAlertTitle: 'Новый период Festive Token Store!',
      testAlertBody: 'Трансляции Twitch Drops активны — заберите до 10 праздничных жетонов.',
      periodStartTitle: 'Начался новый период трансляций!',
      periodStartBody: 'Доступно до {tokens} жетонов. Запускайте стрим с Twitch Drops.',
      periodSoonTitle: 'Скоро старт нового периода Drops',
      periodSoonBody: 'Через {lead} откроется сбор до {tokens} праздничных жетонов.',
    },
    profile: {
      sectionTitle: 'Настройки профиля и языка',
      sectionSubtitle:
        'Быстрое переключение языка интерфейса (UA / RU / EN), параметры аккаунта World of Tanks, часовой пояс и зимние эффекты.',
      languageTitle: 'Язык интерфейса',
      languageDesc: 'Мгновенное переключение между украинским, русским и английским языками.',
      accountTitle: 'Профиль командира',
      nicknameLabel: 'Игровой никнейм',
      nicknamePlaceholder: 'Введите ваш никнейм в WoT',
      serverLabel: 'Игровой регион',
      twitchLinkedLabel: 'Аккаунт Twitch привязан к Wargaming ID',
      twitchLinkedDesc: 'Напоминание-чекбокс, что привязка выполнена и Drops начисляются корректно.',
      timezoneLabel: 'Часовой пояс расписания',
      timezoneLocal: 'Локальное время устройства',
      visualTitle: 'Зимняя атмосфера и эффекты',
      snowLabel: 'Интенсивность зимней анимации снега',
      snowOff: 'Выкл',
      snowGentle: 'Спокойный снег',
      snowBlizzard: 'Метель',
      dataTitle: 'Резервная копия прогресса',
      exportJson: 'Скачать JSON',
      importJson: 'Загрузить JSON',
      importSuccess: 'Прогресс успешно импортирован',
      importError: 'Ошибка чтения файла резервной копии',
      resetTitle: 'Сброс всех отметок',
      resetBtn: 'Сбросить прогресс',
      resetConfirm: 'Подтвердить сброс',
      resetCancel: 'Отмена',
      quickLangLabel: 'Язык',
      savedIndicator: 'Настройки сохраняются автоматически',
    },
    time: {
      d: 'д',
      h: 'ч',
      m: 'м',
      s: 'с',
    },
    footer: {
      disclaimer:
        'Неофициальный трекер кампании Festive Token Store Winter 2026. Все данные сохраняются локально в браузере.',
      sourceLink: 'Открыть официальную новость WoT EU',
    },
  },
  uk: {
    brand: 'Festive Drops · 2026',
    nav: {
      calendar: 'Календар',
      rewards: 'Нагороди',
      notifications: 'Сповіщення',
      profile: 'Профіль',
    },
    hero: {
      eventLabel: 'World of Tanks · Святковий магазин жетонів · Зима 2026',
      title: 'Календар трансляцій і трекер жетонів',
      subtitle:
        'Відмічайте отримані періоди Twitch Drops, отримуйте push-нагадування про старт нових хвиль і плануйте обмін нагород у «Постачанні з тилу».',
      storeWindowLabel: 'Магазин відкритий: 30 лист. 2026 — 18 січ. 2027',
      activeNow: 'Триває зараз',
      nextStartsIn: 'Наступний період через',
      endsIn: 'До кінця поточного періоду',
      campaignFinished: 'Трансляції завершено · Встигніть витратити жетони',
      storeClosesIn: 'Закриття магазину через',
      watchTwitch: 'Відкрити Twitch Drops',
      officialPage: 'Офіційний календар',
      collectedTokens: 'Зібрано жетонів',
      availableBalance: 'Доступно до витрат',
      spentTokens: 'Витрачено в магазині',
      remainingPossible: 'Ще можна отримати',
      ofMax: 'із',
      periodsCompleted: 'Періодів закрито',
      wishlistProgress: 'Ціль списку бажань',
      inGamePath: 'У грі: Ангар → Склад → Постачання з тилу',
    },
    calendar: {
      sectionTitle: 'Розклад періодів трансляцій',
      sectionSubtitle:
        '6 тижнів Twitch Drops (до 120 жетонів) + особливе бойове завдання (+5 жетонів). Позначайте етапи перегляду або весь період одразу.',
      filters: {
        all: 'Усі періоди',
        live: 'Активні',
        upcoming: 'Майбутні',
        claimed: 'Отримані',
        unclaimed: 'Не відмічені',
      },
      addCustomPeriod: 'Додати період',
      exportIcs: 'Експорт у .ICS',
      status: {
        live: 'В ефірі',
        upcoming: 'Незабаром',
        ended: 'Завершено',
      },
      kind: {
        weekday: 'Будні',
        weekend: 'Вихідні',
        mission: 'Бойове завдання',
      },
      weekLabel: 'Тиждень',
      tokensUnit: 'жет.',
      markAllClaimed: 'Позначити весь період',
      unmarkAll: 'Зняти позначки',
      fullyClaimed: 'Отримано повністю',
      partialClaimed: 'Частково отримано',
      reminderOn: 'Нагадування увімк.',
      reminderMuted: 'Нагадування вимк.',
      watchTime: 'хв перегляду',
      combatMission: 'Бойове завдання у грі',
      openStream: 'Дивитись на Twitch',
      deleteCustom: 'Видалити',
      emptyFilter: 'За обраним фільтром періодів немає.',
      resetFilter: 'Показати всі періоди',
      customModal: {
        title: 'Додати додатковий період трансляцій',
        nameLabel: 'Назва періоду',
        namePlaceholder: 'Наприклад: Бонусний стрім розробників',
        startLabel: 'Початок (локальний час)',
        endLabel: 'Завершення (локальний час)',
        tokensLabel: 'Кількість жетонів',
        watchLabel: 'Час перегляду (хвилин)',
        save: 'Зберегти період',
        cancel: 'Скасувати',
      },
    },
    rewards: {
      sectionTitle: 'Магазин нагород і планувальник',
      sectionSubtitle:
        'Додавайте бажані предмети до списку цілей, відмічайте вже отримані нагороди та контролюйте точний баланс жетонів.',
      inGameNote: 'Обмін у грі доступний до 18 січня 2027, 09:00 UTC (Склад → Постачання з тилу)',
      categories: {
        all: 'Усі нагороди',
        vehicles: 'Техніка',
        styles: '2D-стилі',
        commanders: 'Командири',
        supplies: 'Постачання і Преміум',
        wishlist: 'Обране',
      },
      summary: {
        availableToSpend: 'Вільний баланс',
        wishlistCost: 'Сума обраного',
        tokensShortfall: 'Не вистачає на цілі',
        enoughTokens: 'Вистачає на всі цілі',
        redeemedCount: 'Викуплено предметів',
        forecastPrefix: 'Прогноз:',
        forecastReady: 'Усі цілі вже доступні до обміну',
        forecastNeedMore: 'Потрібно закрити ще періодів:',
      },
      costLabel: 'Вартість',
      limitLabel: 'Ліміт',
      redeemedLabel: 'Отримано',
      addToWishlist: 'До цілей',
      inWishlist: 'У цілях',
      redeemOne: 'Позначити викуп',
      undoRedeem: 'Скасувати викуп',
      maxReached: 'Ліміт вичерпано',
      needMoreTokens: 'Недостатньо жетонів',
      emptyWishlist: 'Ви ще не додали нагороди до списку цілей.',
      showAllRewards: 'Перейти до всіх нагород',
    },
    notifications: {
      sectionTitle: 'Центр Push-сповіщень',
      sectionSubtitle:
        'Автоматичні системні та внутрішні нагадування про початок нових періодів Twitch Drops і закриття магазину.',
      permissionTitle: 'Системні Push-сповіщення браузера',
      permissionDesc:
        'Використовує Service Worker і Web Notifications API для миттєвого сповіщення, навіть коли вкладка згорнута.',
      statusGranted: 'Дозволено у браузері',
      statusDenied: 'Заблоковано у браузері',
      statusDefault: 'Очікують дозволу',
      statusUnsupported: 'Режим вбудованих сповіщень',
      enablePushBtn: 'Увімкнути Push-сповіщення',
      testPushBtn: 'Надіслати тестовий Push',
      testPushSent: 'Тестове сповіщення надіслано',
      iframeHint:
        'Якщо браузер обмежує системні сповіщення у вбудованому вікні, застосунок автоматично дублює всі нагадування неоновим банером і звуковим сигналом.',
      leadTimeTitle: 'Коли надсилати нагадування',
      leadTimeDesc: 'Оберіть одне або кілька часових вікон перед початком кожного періоду.',
      leadOptions: {
        atStart: 'У момент старту періоду',
        min15: 'За 15 хвилин до початку',
        hour1: 'За 1 годину до початку',
        day1: 'За 24 години до початку',
      },
      soundLabel: 'Звуковий сигнал нагадувань',
      soundDesc: 'Мʼякий кристалічний сигнал при появі нового сповіщення.',
      storeCloseLabel: 'Попередження про закриття магазину',
      storeCloseDesc: 'Нагадати за 48 годин до 18 січня 2027 (09:00 UTC), щоб жетони не згоріли.',
      bulkTitle: 'Керування періодами',
      enableAllBtn: 'Увімкнути для всіх',
      muteAllBtn: 'Вимкнути всі',
      upcomingQueueTitle: 'Заплановані нагадування',
      noUpcoming: 'Немає активних майбутніх нагадувань.',
      historyTitle: 'Журнал сповіщень',
      clearHistory: 'Очистити журнал',
      markAllRead: 'Прочитати все',
      noHistory: 'Журнал поки порожній. Надішліть тестовий Push, щоб перевірити доставку.',
      channelPush: 'Системний Push',
      channelInApp: 'У застосунку',
      testAlertTitle: 'Новий період Festive Token Store!',
      testAlertBody: 'Трансляції Twitch Drops активні — заберіть до 10 святкових жетонів.',
      periodStartTitle: 'Розпочався новий період трансляцій!',
      periodStartBody: 'Доступно до {tokens} жетонів. Запускайте стрім із Twitch Drops.',
      periodSoonTitle: 'Незабаром старт нового періоду Drops',
      periodSoonBody: 'Через {lead} відкриється збір до {tokens} святкових жетонів.',
    },
    profile: {
      sectionTitle: 'Налаштування профілю та мови',
      sectionSubtitle:
        'Швидке перемикання мови інтерфейсу (UA / RU / EN), параметри акаунта World of Tanks, часовий пояс і зимові ефекти.',
      languageTitle: 'Мова інтерфейсу',
      languageDesc: 'Миттєве перемикання між українською, російською та англійською мовами.',
      accountTitle: 'Профіль командира',
      nicknameLabel: 'Ігровий нікнейм',
      nicknamePlaceholder: 'Введіть ваш нікнейм у WoT',
      serverLabel: 'Ігровий регіон',
      twitchLinkedLabel: 'Акаунт Twitch привʼязано до Wargaming ID',
      twitchLinkedDesc: 'Нагадування-прапорець, що привʼязка виконана і Drops нараховуються коректно.',
      timezoneLabel: 'Часовий пояс розкладу',
      timezoneLocal: 'Локальний час пристрою',
      visualTitle: 'Зимова атмосфера та ефекти',
      snowLabel: 'Інтенсивність зимової анімації снігу',
      snowOff: 'Вимк',
      snowGentle: 'Спокійний сніг',
      snowBlizzard: 'Заметіль',
      dataTitle: 'Резервна копія прогресу',
      exportJson: 'Завантажити JSON',
      importJson: 'Імпортувати JSON',
      importSuccess: 'Прогрес успішно імпортовано',
      importError: 'Помилка читання файлу резервної копії',
      resetTitle: 'Скидання всіх позначок',
      resetBtn: 'Скинути прогрес',
      resetConfirm: 'Підтвердити скидання',
      resetCancel: 'Скасувати',
      quickLangLabel: 'Мова',
      savedIndicator: 'Налаштування зберігаються автоматично',
    },
    time: {
      d: 'д',
      h: 'г',
      m: 'хв',
      s: 'с',
    },
    footer: {
      disclaimer:
        'Неофіційний трекер кампанії Festive Token Store Winter 2026. Усі дані зберігаються локально у браузері.',
      sourceLink: 'Відкрити офіційну новину WoT EU',
    },
  },
  en: {
    brand: 'Festive Drops · 2026',
    nav: {
      calendar: 'Calendar',
      rewards: 'Rewards',
      notifications: 'Alerts',
      profile: 'Profile',
    },
    hero: {
      eventLabel: 'World of Tanks · Festive Token Store · Winter 2026',
      title: 'Broadcast Calendar & Token Tracker',
      subtitle:
        'Check off claimed Twitch Drops periods, trigger push reminders when new waves open, and plan every reward in Supplies from the Rear.',
      storeWindowLabel: 'Store Open: Nov 30, 2026 — Jan 18, 2027',
      activeNow: 'Live Now',
      nextStartsIn: 'Next period starts in',
      endsIn: 'Current period ends in',
      campaignFinished: 'Drops concluded · Spend your remaining tokens',
      storeClosesIn: 'Store closes in',
      watchTwitch: 'Open Twitch Drops',
      officialPage: 'Official Schedule',
      collectedTokens: 'Tokens Collected',
      availableBalance: 'Available to Spend',
      spentTokens: 'Redeemed in Store',
      remainingPossible: 'Still Earnable',
      ofMax: 'of',
      periodsCompleted: 'Periods Completed',
      wishlistProgress: 'Wishlist Target',
      inGamePath: 'In-game: Garage → Depot → Supplies from the Rear',
    },
    calendar: {
      sectionTitle: 'Broadcast Period Schedule',
      sectionSubtitle:
        '6 weeks of Twitch Drops (up to 120 tokens) plus the Catch-Up Combat Mission (+5 tokens). Toggle individual watch steps or mark an entire period.',
      filters: {
        all: 'All Periods',
        live: 'Live',
        upcoming: 'Upcoming',
        claimed: 'Claimed',
        unclaimed: 'Unclaimed',
      },
      addCustomPeriod: 'Add Period',
      exportIcs: 'Export .ICS',
      status: {
        live: 'Live Now',
        upcoming: 'Upcoming',
        ended: 'Ended',
      },
      kind: {
        weekday: 'Weekday',
        weekend: 'Weekend',
        mission: 'Combat Mission',
      },
      weekLabel: 'Week',
      tokensUnit: 'tok.',
      markAllClaimed: 'Mark Period Claimed',
      unmarkAll: 'Clear Period',
      fullyClaimed: 'Fully Claimed',
      partialClaimed: 'Partially Claimed',
      reminderOn: 'Alert On',
      reminderMuted: 'Alert Muted',
      watchTime: 'min watched',
      combatMission: 'In-game Combat Mission',
      openStream: 'Watch on Twitch',
      deleteCustom: 'Remove',
      emptyFilter: 'No broadcast periods match the selected filter.',
      resetFilter: 'Show All Periods',
      customModal: {
        title: 'Add Custom Broadcast Period',
        nameLabel: 'Period Title',
        namePlaceholder: 'e.g. Bonus Developer Livestream',
        startLabel: 'Start (local time)',
        endLabel: 'End (local time)',
        tokensLabel: 'Token Reward',
        watchLabel: 'Watch Duration (minutes)',
        save: 'Save Period',
        cancel: 'Cancel',
      },
    },
    rewards: {
      sectionTitle: 'Reward Store & Wishlist Planner',
      sectionSubtitle:
        'Pin your priority items to the wishlist, track redeemed rewards, and calculate exact remaining token requirements.',
      inGameNote: 'In-game redemption open until Jan 18, 2027, 09:00 UTC (Depot → Supplies from the Rear)',
      categories: {
        all: 'All Rewards',
        vehicles: 'Vehicles',
        styles: '2D Styles',
        commanders: 'Commanders',
        supplies: 'Supplies & Premium',
        wishlist: 'Wishlist',
      },
      summary: {
        availableToSpend: 'Available Balance',
        wishlistCost: 'Wishlist Total',
        tokensShortfall: 'Tokens Needed',
        enoughTokens: 'All Targets Covered',
        redeemedCount: 'Items Redeemed',
        forecastPrefix: 'Forecast:',
        forecastReady: 'You can redeem every item on your wishlist now',
        forecastNeedMore: 'Remaining periods needed:',
      },
      costLabel: 'Cost',
      limitLabel: 'Limit',
      redeemedLabel: 'Redeemed',
      addToWishlist: 'Add to Goals',
      inWishlist: 'In Goals',
      redeemOne: 'Mark Redeemed',
      undoRedeem: 'Undo Redeem',
      maxReached: 'Limit Reached',
      needMoreTokens: 'Not Enough Tokens',
      emptyWishlist: 'Your reward wishlist is currently empty.',
      showAllRewards: 'Browse All Rewards',
    },
    notifications: {
      sectionTitle: 'Push Notification Center',
      sectionSubtitle:
        'Automated browser push and in-app alerts whenever a new Twitch Drops period opens or the Festive Store approaches closing.',
      permissionTitle: 'Browser Push Notifications',
      permissionDesc:
        'Uses Service Worker and Web Notifications API to alert you even when this tab is minimized.',
      statusGranted: 'Enabled in Browser',
      statusDenied: 'Blocked in Browser',
      statusDefault: 'Permission Pending',
      statusUnsupported: 'In-App Alert Mode',
      enablePushBtn: 'Enable Push Notifications',
      testPushBtn: 'Send Test Push',
      testPushSent: 'Test notification dispatched',
      iframeHint:
        'If your browser restricts system notifications inside an embedded frame, every alert is automatically delivered via an in-app neon banner and audio chime.',
      leadTimeTitle: 'Reminder Lead Times',
      leadTimeDesc: 'Choose when alerts should fire relative to each period start.',
      leadOptions: {
        atStart: 'Right when period opens',
        min15: '15 minutes before start',
        hour1: '1 hour before start',
        day1: '24 hours before start',
      },
      soundLabel: 'Notification Chime',
      soundDesc: 'Subtle crystalline tone played whenever an alert triggers.',
      storeCloseLabel: 'Store Closing Warning',
      storeCloseDesc: 'Send a reminder 48 hours before Jan 18, 2027 (09:00 UTC) so no tokens expire.',
      bulkTitle: 'Per-Period Controls',
      enableAllBtn: 'Enable All',
      muteAllBtn: 'Mute All',
      upcomingQueueTitle: 'Scheduled Reminders',
      noUpcoming: 'No active upcoming reminders scheduled.',
      historyTitle: 'Notification Log',
      clearHistory: 'Clear Log',
      markAllRead: 'Mark All Read',
      noHistory: 'No alerts triggered yet. Click Send Test Push to verify delivery.',
      channelPush: 'System Push',
      channelInApp: 'In-App Banner',
      testAlertTitle: 'New Festive Token Store Period Live!',
      testAlertBody: 'Twitch Drops streams are active — claim up to 10 Festive Tokens now.',
      periodStartTitle: 'New Broadcast Period Started!',
      periodStartBody: 'Up to {tokens} tokens are now live. Tune into a Drops-enabled stream.',
      periodSoonTitle: 'Upcoming Drops Period Soon',
      periodSoonBody: 'Opens in {lead} — earn up to {tokens} Festive Tokens.',
    },
    profile: {
      sectionTitle: 'Profile & Language Settings',
      sectionSubtitle:
        'Instant interface language switching (UK / RU / EN), World of Tanks profile details, schedule timezone, and winter snow animation.',
      languageTitle: 'Interface Language',
      languageDesc: 'Switch instantly between Ukrainian, Russian, and English across the entire app.',
      accountTitle: 'Commander Profile',
      nicknameLabel: 'In-Game Nickname',
      nicknamePlaceholder: 'Enter your WoT nickname',
      serverLabel: 'Server Region',
      twitchLinkedLabel: 'Twitch linked to Wargaming ID',
      twitchLinkedDesc: 'Personal checklist confirming Drops are linked to your active account.',
      timezoneLabel: 'Schedule Timezone',
      timezoneLocal: 'Device Local Time',
      visualTitle: 'Winter Atmosphere & Motion',
      snowLabel: 'Winter Snowfall Intensity',
      snowOff: 'Off',
      snowGentle: 'Gentle Snow',
      snowBlizzard: 'Blizzard',
      dataTitle: 'Progress Backup',
      exportJson: 'Export JSON',
      importJson: 'Import JSON',
      importSuccess: 'Progress backup restored',
      importError: 'Could not read backup file',
      resetTitle: 'Reset All Progress',
      resetBtn: 'Reset Progress',
      resetConfirm: 'Confirm Reset',
      resetCancel: 'Cancel',
      quickLangLabel: 'Language',
      savedIndicator: 'Changes are saved automatically',
    },
    time: {
      d: 'd',
      h: 'h',
      m: 'm',
      s: 's',
    },
    footer: {
      disclaimer:
        'Unofficial Festive Token Store Winter 2026 campaign companion. All progress is stored locally in your browser.',
      sourceLink: 'Open Official WoT EU News',
    },
  },
};

export function getLocaleCode(lang: Lang): string {
  if (lang === 'uk') return 'uk-UA';
  if (lang === 'ru') return 'ru-RU';
  return 'en-GB';
}

export function formatDateTime(
  iso: string,
  lang: Lang,
  timezone: TimezoneOption,
  includeYear = false
): string {
  const date = new Date(iso);
  const options: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    ...(includeYear ? { year: 'numeric' } : {}),
    ...(timezone !== 'local' ? { timeZone: timezone } : {}),
  };

  try {
    return new Intl.DateTimeFormat(getLocaleCode(lang), options).format(date);
  } catch {
    return date.toUTCString().slice(5, 22);
  }
}

export function formatCountdown(ms: number, lang: Lang): string {
  const safe = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(safe / 86400);
  const hours = Math.floor((safe % 86400) / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  const u = TRANSLATIONS[lang].time;

  const pad = (n: number) => String(n).padStart(2, '0');
  if (days > 0) {
    return `${days}${u.d} ${pad(hours)}${u.h} ${pad(minutes)}${u.m} ${pad(seconds)}${u.s}`;
  }
  return `${pad(hours)}${u.h} ${pad(minutes)}${u.m} ${pad(seconds)}${u.s}`;
}
