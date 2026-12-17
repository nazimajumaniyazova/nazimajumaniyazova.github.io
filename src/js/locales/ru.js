// Russian texts for src/js/i18n.js. Each key is the English text of an element
// (or an attribute) exactly as it reads on the page, with spaces collapsed;
// the value is what replaces it. Values may contain the same markup as the
// English element. If you change an English text in index.html, change its key
// here too, otherwise that piece simply stays in English.
(function () {
  'use strict';

  const P = window.Portfolio;
  if (!P) return;
  P.locales = P.locales || {};

  P.locales.ru = {
    Cases: 'Кейсы',
    'Asakabank · 5 core modules': 'Asakabank · 5 ключевых модулей',
    'PLATMA · 11 chart types': 'PLATMA · 11 типов графиков',
    'Asakabank · Role-based access': 'Asakabank · Ролевой доступ',
    'Asakabank · 2,700 → 228': 'Asakabank · 2700 → 228 строк',
    '2,700 → 228': '2700 → 228 строк',
    'Rebuilding a risk platform in React': 'Переписывание платформы управления рисками на React',
    '5 core modules': '5 ключевых модулей',
    'The bank needed to move its risk platform to React and TypeScript. A user opening a dashboard would only need a fraction of the reporting and case management tools.':
      'Банк переводил платформу управления рисками на React и TypeScript. Сотруднику, который открывает дашборд, сразу нужна лишь часть инструментов для отчётности и работы с делами.',
    'I designed the frontend architecture and routing and built five core modules. I split the code by route so the browser loads each module when the user opens it.':
      'Я спроектировала архитектуру фронтенда и маршрутизацию, разработала пять ключевых модулей. Разделила код по маршрутам, чтобы браузер загружал каждый модуль при переходе в него.',
    'About 45% of the JavaScript now loads after the initial page request. For dashboards, I cached requests with TanStack Query and debounced search and filters.':
      'Около 45% JavaScript теперь загружается по мере необходимости. На дашбордах я добавила кеширование запросов через TanStack Query и отложила отправку запросов до паузы во вводе.',
    'Building a visual editor for low-code apps': 'Визуальный редактор для low-code приложений',
    '11 chart types': '11 типов графиков',
    'A chart in a visual editor has two constraints. It must stay inside its parent when dragged and adapt when the user resizes the container.':
      'У графика в визуальном редакторе два ограничения. При перетаскивании он должен оставаться внутри родительского блока, а при изменении размеров блока подстраиваться под него.',
    'I built nested drag and drop with react-dnd and react-rnd in the UI builder microfrontend. I constrained movement to the parent and aligned widget sizes to the grid.':
      'В микрофронтенде конструктора я реализовала перетаскивание вложенных элементов с помощью react-dnd и react-rnd. Ограничила перемещение границами родителя и привязала размеры виджетов к сетке.',
    'I built widgets for 11 chart types with ECharts and Plotly. ResizeObserver tracks changes to the container even when the browser window stays the same size. The widgets also validate their configuration.':
      'Я разработала виджеты для 11 типов графиков на ECharts и Plotly. ResizeObserver отслеживает размер контейнера, даже если ширина окна браузера не меняется. Виджеты также проверяют настройки графиков.',
    'Managing loan recovery cases across roles': 'Согласование дел по взысканию задолженности',
    'Role-based access': 'Ролевой доступ',
    'Different employees handle a case at each approval stage. The interface needs to reflect who can edit it, which fields are required and when the case is locked.':
      'На каждом этапе согласования с делом работают разные сотрудники. Интерфейс должен показывать, кто может его изменить, какие поля нужно заполнить и когда дело заблокировано.',
    'I used server-provided permissions to determine the available actions and generated dynamic forms from JSON schemas supplied by the backend.':
      'Я использовала права, полученные от сервера, для отображения доступных действий. Формы строила динамически по JSON-схемам с бэкенда.',
    'I implemented the approval flow with case locking and a full audit trail. Staff can review the history of a case as it moves through approval.':
      'Я реализовала согласование с блокировкой дела и журналом изменений. Сотрудники могут проследить историю дела на всех этапах согласования.',
    'Splitting a large React component': 'Рефакторинг крупного React-компонента',
    'One React component had grown to 2,700 lines. UI changes and updates to business logic involved editing the same file.':
      'Один React-компонент вырос до 2700 строк. Для изменений в интерфейсе и бизнес-логике приходилось править один и тот же файл.',
    'I extracted stateful logic into custom hooks, moved shared functions into utilities and split the UI into smaller components.':
      'Я вынесла логику состояния в собственные хуки, общие функции в утилиты, а интерфейс разделила на небольшие компоненты.',
    'The main component now has 228 lines. This measures the size of the entry component only. The extracted logic lives in separate modules.':
      'В основном компоненте осталось 228 строк. Эта цифра относится только к главному компоненту. Вынесенная логика находится в отдельных модулях.',
    'One source for two views': 'Два режима из одного источника',
    'I wanted recruiters to scan a familiar resume and developers to explore files without keeping two copies of my work history in sync.':
      'Я хотела дать рекрутерам привычное резюме, а разработчикам возможность изучать файлы. При этом мне важно обновлять опыт работы в одном месте.',
    'Each file is an HTML section with an ID and a path. The editor uses that registry for tabs and navigation. The resume reads the same sections and builds a single page.':
      'Каждый файл представлен HTML-секцией с идентификатором и путём. Редактор использует этот список для вкладок и навигации. Резюме собирается из тех же секций.',
    'Switching languages rebuilds the resume from the translated content. The trade-off is that changes to the markup also need a check in both views.':
      'При смене языка резюме собирается заново из переведённого содержимого. Из-за этой связи при изменении разметки нужно проверять оба режима.',
    'The challenge': 'Задача',
    'My approach': 'Мой подход',
    'The result': 'Результат',
    '"I separated game logic from the React UI, documented reusable components in Storybook and tested gameplay with Vitest and Playwright. The game also works offline."':
      '"Я отделила игровую логику от интерфейса React, описала компоненты в Storybook и протестировала игру с Vitest и Playwright. Игра работает и без сети."',
    '"A Web Worker searches for the shortest solution on boards up to 4×4 and falls back to a constructive algorithm. I used property-based tests to check generated boards."':
      '"Web Worker ищет кратчайшее решение на полях до 4×4 и при необходимости переходит к конструктивному алгоритму. Для проверки генерации полей я использовала тесты на основе свойств."',
    'I build banking tools and low-code editors with React and TypeScript. I have 5 years of frontend experience, including 3 in banking and fintech.':
      'Разрабатываю банковские системы и визуальные конструкторы на React и TypeScript. У меня 5 лет опыта во фронтенде, из них 3 года в банковской сфере и финтехе.',
    'Engineering case studies': 'Инженерные кейсы',
    'Open-source projects': 'Проекты с открытым кодом',
    'Commercial projects': 'Коммерческие проекты',
    '## Selected work': '## Избранные работы',
    'I built 5 core modules and deferred about 45% of the JavaScript with route-level code splitting.':
      'Разработала 5 ключевых модулей и отложила загрузку около 45% JavaScript, разделив код по маршрутам.',
    'I built nested drag and drop and 11 chart types for a visual app builder.':
      'Реализовала перетаскивание вложенных элементов и 11 типов графиков для конструктора приложений.',
    'All case studies': 'Все кейсы',
    'I design frontend architecture, build data dashboards and take features from the first design review through testing and release. I also review pull requests and mentor frontend developers.':
      'Проектирую архитектуру фронтенда, разрабатываю дашборды и веду задачи от обсуждения макетов до тестирования и выпуска. Провожу ревью кода и помогаю начинающим разработчикам.',
    'Live demo': 'Открыть демо',
    'Get in touch': 'Связаться',
    'Frontend engineer · React & TypeScript · Tashkent':
      'Frontend-разработчик · React и TypeScript · Ташкент',
    'Explore {help} or get in touch {hire}.': 'Справка {help} · Контакты {hire}',

    // ---------- Page and editor chrome ----------
    'Nazima Jumaniyazova | Frontend Engineer · React & TypeScript':
      'Nazima Jumaniyazova | Frontend-разработчик · React, TypeScript и финтех',
    'Skip to content': 'Перейти к содержимому',
    'Toggle explorer': 'Показать или скрыть проводник',
    'Resume view': 'Резюме',
    'Resume view: my resume as a regular page': 'Открыть резюме на одной странице',
    Tools: 'Инструменты',
    'Explorer (Ctrl B)': 'Проводник (Ctrl B)',
    'Search in files (Ctrl Shift F)': 'Поиск по файлам (Ctrl Shift F)',
    'Source control (Ctrl Shift G)': 'Контроль версий (Ctrl Shift G)',
    'Run and debug (F5)': 'Запуск и отладка (F5)',
    Run: 'Запуск',
    'Toggle terminal (Ctrl J)': 'Показать или скрыть терминал (Ctrl J)',
    'Terminal (Ctrl J)': 'Терминал (Ctrl J)',
    'Settings (Ctrl ,)': 'Настройки (Ctrl ,)',
    'Change color theme': 'Сменить цветовую тему',
    'Side bar': 'Боковая панель',
    Explorer: 'Проводник',
    Search: 'Поиск',
    Files: 'Файлы',
    'My path as a commit graph. Click a commit to see what it added.':
      'Мой путь в виде графа коммитов. Нажмите на коммит, чтобы увидеть, что он добавил.',
    'Search in all files': 'Поиск по всем файлам',
    'Search in files': 'Поиск в файлах',
    'Tip: press Ctrl K to jump to any file, Ctrl Shift F to search inside them, or type help in the terminal.':
      'Совет: <kbd>Ctrl K</kbd> открывает любой файл, <kbd>Ctrl Shift F</kbd> ищет внутри файлов, а в терминале можно набрать <kbd>help</kbd>.',
    'Resize the side bar': 'Изменить ширину боковой панели',
    'Drag to resize, double-click to reset':
      'Перетащите, чтобы изменить размер. Двойной щелчок сбрасывает его',
    'Open files': 'Открытые файлы',
    'Split editor right': 'Разделить редактор вправо',
    'Split editor right (or drag a tab to the right)':
      'Разделить редактор вправо (или перетащите вкладку вправо)',
    Preview: 'Превью',
    'No file is open.': 'Нет открытых файлов.',
    'Open README.md': 'Открыть README.md',
    'Ctrl K search files and commands': '<kbd>Ctrl K</kbd> поиск файлов и команд',
    'Ctrl J toggle the terminal': '<kbd>Ctrl J</kbd> показать или скрыть терминал',
    'Second editor': 'Второй редактор',
    'Close the second editor': 'Закрыть второй редактор',
    'Open to the side': 'Открыть сбоку',
    Terminal: 'Терминал',
    'Resize the terminal': 'Изменить высоту терминала',
    'try: help, hire, npm test, snake': 'попробуйте: help, hire, npm test, snake',
    'Clear terminal': 'Очистить терминал',
    'Toggle terminal': 'Показать или скрыть терминал',
    'Terminal command': 'Команда терминала',
    'Source control': 'Контроль версий',
    'Local time in Tashkent': 'Местное время в Ташкенте',
    Tashkent: 'Ташкент',
    'Search files and commands': 'Поиск файлов и команд',
    Results: 'Результаты',
    'no public link': 'нет публичной ссылки',
    'Nazima Jumaniyazova, frontend software engineer from Tashkent.':
      'Nazima Jumaniyazova, frontend-разработчик из Ташкента.',
    '5 years with React and TypeScript, 3 of them in banking and fintech.':
      '5 лет с React и TypeScript, из них 3 года в банкинге и финтехе.',
    'Open to relocation and business trips.': 'Готова к переезду и командировкам.',
    'Type {help} to see what this terminal can do.':
      'Наберите {help}, чтобы узнать, что умеет этот терминал.',

    // ---------- .vscode/settings.json ----------
    'Editor settings': 'Настройки редактора',
    '↺ Reset to defaults': '↺ Сбросить настройки',
    '// Click a value to change it. The editor reacts right away':
      '// Нажмите на значение, чтобы изменить его. Редактор сразу',
    '// and remembers your choice in this browser.':
      '// применит его и запомнит выбор в этом браузере.',
    'editor.fontSize in pixels': 'editor.fontSize в пикселях',
    'Smaller font': 'Шрифт меньше',
    'Bigger font': 'Шрифт больше',
    '// wide screens': '// на широких экранах',
    '// "en" or "ru"': '// "en" или "ru"',

    // ---------- README.md ----------
    '> Frontend Software Engineer, Tashkent':
      '<span class="m">&gt;</span> Frontend-разработчик, Ташкент',
    'Frontend Engineer with 5 years of experience building and maintaining scalable web applications using React and TypeScript, including 3 years developing banking and fintech products.':
      'Frontend-разработчик с 5-летним опытом создания и поддержки масштабируемых веб-приложений на <code class="s">React</code> и <code class="s">TypeScript</code>, из них 3 года в разработке банковских и финтех-продуктов.',
    'I specialize in building complex, data-intensive interfaces, translating UI/UX designs into responsive applications, and optimizing frontend performance.':
      'Специализируюсь на сложных интерфейсах с большим объёмом данных: превращаю UI/UX-макеты в адаптивные приложения и оптимизирую производительность фронтенда.',
    'I take ownership of features end to end — from technical implementation and architecture decisions to testing and production delivery.':
      'Веду фичи от начала до конца — от технической реализации и архитектурных решений до тестирования и выкладки в продакшен.',
    'Beyond development, I actively participate in code reviews, maintain technical documentation, and mentor fellow frontend engineers. Experienced in collaborating with cross-functional, distributed, and remote-first teams.':
      'Помимо разработки, активно участвую в код-ревью, веду техническую документацию и менторю других фронтенд-разработчиков. Есть опыт работы в кросс-функциональных, распределённых и удалённых командах.',
    '## Start here': '## С чего начать',
    'what I have built': 'что я сделала',
    'where I have worked': 'где я работала',
    'what I work with': 'с чем я работаю',
    'teaching at The Rolling Scopes School': 'преподаю в The Rolling Scopes School',
    'how to reach me': 'как со мной связаться',
    'my public repositories, live from GitHub': 'мои публичные репозитории прямо с GitHub',
    '## Shortcuts': '## Горячие клавиши',
    '- Resume view in the title bar shows all of this as a regular resume':
      '<span class="m">-</span> <kbd>Резюме</kbd> в верхней панели показывает всё это обычным резюме',
    '- Ctrl K search files and commands':
      '<span class="m">-</span> <kbd>Ctrl K</kbd> поиск файлов и команд',
    '- Ctrl Shift F search inside all files':
      '<span class="m">-</span> <kbd>Ctrl Shift F</kbd> поиск по содержимому всех файлов',
    '- Ctrl J toggle the terminal':
      '<span class="m">-</span> <kbd>Ctrl J</kbd> показать или скрыть терминал',
    '- Ctrl B toggle the explorer':
      '<span class="m">-</span> <kbd>Ctrl B</kbd> показать или скрыть проводник',
    '- press ▶ Run in any project file to start it':
      '<span class="m">-</span> нажмите <kbd>▶ Run</kbd> в файле любого проекта, чтобы запустить его',
    '- hover a skill to see where I used it':
      '<span class="m">-</span> наведите на навык, чтобы увидеть, где я его применяла',
    '- Ctrl Shift G my path as a commit graph':
      '<span class="m">-</span> <kbd>Ctrl Shift G</kbd> мой путь в виде графа коммитов',
    '- F5 step through my career in the debugger':
      '<span class="m">-</span> <kbd>F5</kbd> пройти по моей карьере в отладчике',
    '- drag a tab to the right to open two files side by side':
      '<span class="m">-</span> перетащите вкладку вправо, чтобы открыть два файла рядом',
    '- drag the edge of the side bar or the terminal to resize them':
      '<span class="m">-</span> потяните за край боковой панели или терминала, чтобы изменить их размер',
    '- settings.json font size, word wrap and more':
      '<span class="m">-</span> <a href="#settings">settings.json</a> язык, размер шрифта, перенос строк и не только',
    '- type help in the terminal to see what it can do':
      '<span class="m">-</span> наберите <kbd>help</kbd> в терминале, чтобы узнать, что он умеет',
    'Portrait of Nazima Jumaniyazova': 'Портрет: Nazima Jumaniyazova',
    'View case studies': 'Смотреть кейсы',
    'Project demos are being updated.': 'Обновляю демоверсии проектов.',
    'Download CV': 'Скачать CV',

    // ---------- about.md ----------
    '# About me': '# Обо мне',
    // The about.md paragraphs are the same as the README ones above.
    '## Right now': '## Сейчас',
    '- Building product interfaces at PLATMA as a remote contractor':
      '<span class="m">-</span> Разрабатываю интерфейсы продукта в <a href="#experience">PLATMA</a> по контракту, удалённо',
    '- Developing banking web applications at Asakabank':
      '<span class="m">-</span> Разрабатываю банковские веб-приложения в <a href="#experience">Asakabank</a>',
    '- Mentoring at The Rolling Scopes School':
      '<span class="m">-</span> Менторю в <a href="#mentoring">The Rolling Scopes School</a>',
    '- Based in Tashkent, open to relocation and business trips':
      '<span class="m">-</span> Живу в Ташкенте, готова к переезду и командировкам',
    '<!-- next:': '&lt;!-- дальше:',
    '// next:': '// дальше:',
    '// see also:': '// см. также:',
    '<!-- see also:': '&lt;!-- см. также:',
    '// more on': '// больше на',

    // ---------- skills.json, experience.ts ----------
    Skills: 'Навыки',
    Experience: 'Опыт работы',
    "'Sep 2025 – present'": "'сен 2025 – сейчас'",
    "'Sep 2023 – present'": "'сен 2023 – сейчас'",
    "'Sep 2021 – Sep 2023'": "'сен 2021 – сен 2023'",
    "'Frontend Software Engineer'": "'Frontend-разработчик'",
    "'Remote, part-time contract'": "'Удалённо, контракт с частичной занятостью'",
    "'Tashkent, Uzbekistan'": "'Ташкент, Узбекистан'",
    "'Developed features for the UI-builder micro-frontend of a Webpack Module Federation platform.'":
      "'Разрабатываю функциональность микрофронтенда визуального конструктора на платформе с Webpack Module Federation.'",
    "'Built nested drag-and-drop on the builder canvas (react-dnd, react-rnd) with boundary clamping and grid-based sizing.'":
      "'Сделала вложенный drag-and-drop на холсте конструктора (react-dnd, react-rnd) с ограничением по границам и размерами по сетке.'",
    "'Built ECharts and Plotly chart widgets from scratch (11 chart types), with ResizeObserver-based responsive resizing and config validation.'":
      "'С нуля сделала виджеты графиков на ECharts и Plotly (11 типов графиков) с адаптивным изменением размера через ResizeObserver и проверкой конфигурации.'",
    "'Extended the Table and Tabs widgets, and removed password-reset tokens from URLs to keep them out of analytics.'":
      "'Расширила виджеты таблицы и вкладок и убрала токены сброса пароля из URL, чтобы они не попадали в аналитику.'",
    "'Designed the architecture and routing for a full React/TypeScript rewrite of the bank’s risk-management platform. Main contributor (~47% of commits), building 5 core modules.'":
      "'Спроектировала архитектуру и роутинг для полного переписывания банковской платформы управления рисками на React и TypeScript. Основной контрибьютор (~47% коммитов), сделала 5 ключевых модулей.'",
    "'Engineered a multi-stage case-management workflow for loan recovery: role-based access control with server-driven permissions, dynamic forms rendered from backend JSON schemas, an approval flow with case locking, and a full audit trail.'":
      "'Разработала многоэтапный workflow ведения дел по возврату кредитов: ролевой доступ с правами, которые приходят с сервера, динамические формы по JSON-схемам с бэкенда, процесс согласования с блокировкой дела и полный журнал действий.'",
    "'Improved load performance with route-level code splitting: lazy-loaded modules keep ~45% of the JavaScript out of the initial load. Introduced TanStack Query for request caching on dashboards and debounced search and filters.'":
      "'Ускорила загрузку за счёт code splitting на уровне маршрутов: лениво загружаемые модули оставляют ~45% JavaScript за пределами первой загрузки. Внедрила TanStack Query для кеширования запросов на дашбордах и debounce для поиска и фильтров.'",
    "'Refactored legacy code to improve maintainability and reduce technical debt: decomposed a 2,700-line component into custom hooks, utilities and subcomponents (228 lines), enforced type safety by removing @ts-nocheck, and replaced silent failures with user-facing error handling in 100+ files.'":
      "'Отрефакторила legacy-код, чтобы упростить поддержку и сократить технический долг: разбила компонент на 2700 строк на хуки, утилиты и подкомпоненты (осталось 228 строк), вернула проверку типов, убрав @ts-nocheck, и заменила «тихие» ошибки на понятные пользователю сообщения в 100+ файлах.'",
    "'Built risk dashboards and regulatory reports with ApexCharts and Ant Design tables, with server-side pagination and Excel/PDF export.'":
      "'Сделала риск-дашборды и регуляторные отчёты на ApexCharts и таблицах Ant Design с серверной пагинацией и экспортом в Excel и PDF.'",
    "'VideoHub.uz: LMS with progress tracking, role-based access and in-app messaging.'":
      "'VideoHub.uz: LMS с отслеживанием прогресса, ролевым доступом и встроенными сообщениями.'",
    "'DachaTop.uz: real-estate portal with authentication, analytics and listing management.'":
      "'DachaTop.uz: портал недвижимости с авторизацией, аналитикой и управлением объявлениями.'",
    "'Scolaro.uz: university admissions platform with advanced filtering and reviews.'":
      "'Scolaro.uz: платформа для поступления в вузы с расширенными фильтрами и отзывами.'",
    "'Built responsive React interfaces, integrated REST APIs, and implemented business logic and user scenarios, working directly with designers and clients to translate Figma designs into production.'":
      "'Разрабатывала адаптивные интерфейсы на React, подключала REST API, реализовывала бизнес-логику и пользовательские сценарии. Работала напрямую с дизайнерами и заказчиками, превращая макеты Figma в готовый продукт.'",

    // ---------- Projects ----------
    '"Frontend, at Brain Development"': '"Frontend, в Brain Development"',
    '"A real-estate portal for renting dachas, with authentication, analytics and listing management."':
      '"Портал аренды дач с авторизацией, аналитикой и управлением объявлениями."',
    '"A learning management system (LMS) with progress tracking, role-based access and in-app messaging."':
      '"Система управления обучением (LMS) с отслеживанием прогресса, ролевым доступом и встроенными сообщениями."',
    '"A university admissions platform with advanced filtering and reviews."':
      '"Платформа для поступления в вузы с расширенными фильтрами и отзывами."',
    '"A transport rental platform offering minivans and minibuses for city transfers, tours, business trips, and events with or without a driver."':
      '"Платформа аренды транспорта: минивэны и микроавтобусы для трансферов по городу, туров, деловых поездок и мероприятий, с водителем или без."',
    '"MyMehmon.uz partner panel"': '"Панель партнёра MyMehmon.uz"',
    '"An admin panel for a hospitality booking platform that allows hotel owners to manage listings, rooms, bookings, and services."':
      '"Админ-панель платформы бронирования жилья, где владельцы отелей управляют объектами, номерами, бронированиями и услугами."',
    '"Advanced Todo app"': '"Todo-приложение"',
    '"Todo application with a simple list and an async list. A small study project."':
      '"Todo-приложение с обычным и асинхронным списком. Небольшой учебный проект."',
    'Open live site': 'Открыть сайт',
    'Next project': 'Следующий проект',
    'View code': 'Смотреть код',
    'Open DachaTop.uz': 'Открыть DachaTop.uz',
    'Open Videohub.uz': 'Открыть Videohub.uz',
    'Open Advanced Todo app': 'Открыть Todo-приложение',
    'DachaTop.uz listing page with filters, calendar and dacha cards':
      'Страница объявлений DachaTop.uz с фильтрами, календарём и карточками дач',
    'Videohub.uz home page with a list of programming courses':
      'Главная страница Videohub.uz со списком курсов по программированию',
    'Advanced Todo app with simple and async lists':
      'Todo-приложение с обычным и асинхронным списками',

    // ---------- github/repos.json (src/js/github.js) ----------
    'GitHub repositories': 'Репозитории на GitHub',
    '↻ Refresh': '↻ Обновить',
    'Open on GitHub': 'Открыть на GitHub',
    '// My public repositories, live from the GitHub API.':
      '// Мои публичные репозитории, напрямую из GitHub API.',
    '// Opening the file loads them.': '// Они загружаются при открытии файла.',
    '// Loading…': '// Загрузка…',
    '// GitHub is not answering right now (offline or rate limit).':
      '// GitHub сейчас не отвечает (нет сети или исчерпан лимит запросов).',
    'Try again': 'Повторить',
    '// {count} repositories, forks left out. Fetched at {time}.':
      '// Репозиториев: {count}, без форков. Загружено в {time}.',
    '// {count} more.': '// Ещё {count}.',
    'Show all': 'Показать все',
    'Could not load the repositories.': 'Не удалось загрузить репозитории.',
    'Loading…': 'Загрузка…',
    Live: 'Сайт',

    // ---------- Run and Debug (src/js/debug.js) ----------
    '▶ Debug my career': '▶ Отладить мою карьеру',
    'Run and Debug': 'Запуск и отладка',
    'Start debugging': 'Начать отладку',
    Stop: 'Остановить',
    'Steps through my career like a program. Every stage is a breakpoint, the variables come from the files.':
      'Проходит по моей карьере, как по программе. Каждый этап это точка останова, а переменные берутся из файлов.',
    Variables: 'Переменные',
    'Call stack': 'Стек вызовов',
    Breakpoints: 'Точки останова',
    'Not running.': 'Отладка не запущена.',
    Debug: 'Отладка',
    'Continue (F5)': 'Продолжить (F5)',
    'Step over (F10)': 'Шаг с обходом (F10)',
    'Restart (Ctrl Shift F5)': 'Перезапустить (Ctrl Shift F5)',
    'Stop (Shift F5)': 'Остановить (Shift F5)',
    'Paused on': 'Пауза:',
    'Debugging finished': 'Отладка завершена',

    // ---------- mentoring.md, education.md, certificates.json, languages.yml ----------
    '# Mentoring': '# Менторство',
    '**Frontend Mentor, The Rolling Scopes School**':
      '**Frontend-ментор, The Rolling Scopes School**',
    'Dec 2025 – present': 'дек 2025 – сейчас',
    'I mentor groups of 2–6 aspiring frontend developers through an intensive 11–13 week program at RS School, a free community-driven coding school with 1,500+ graduates worldwide.':
      'Веду группы из 2–6 начинающих frontend-разработчиков по интенсивной программе на 11–13 недель в RS School. Это бесплатная школа программирования, которую развивает сообщество, у неё более 1 500 выпускников по всему миру.',
    '- Conduct technical screening interviews on HTML, CSS and JavaScript fundamentals':
      '<span class="m">-</span> Провожу технические собеседования по основам HTML, CSS и JavaScript',
    '- Review student pull requests weekly: code quality, architecture, DRY/KISS, semantic HTML, CSS structure and JS patterns':
      '<span class="m">-</span> Каждую неделю проверяю пул-реквесты студентов: качество кода, архитектуру, DRY/KISS, семантичный HTML, структуру CSS и паттерны JS',
    '- Run weekly 60–90 minute sessions on curriculum topics':
      '<span class="m">-</span> Провожу еженедельные занятия по 60–90 минут по темам программы',
    '- Grade assignments against defined criteria and guide students from beginners to job-ready junior developers':
      '<span class="m">-</span> Оцениваю задания по чётким критериям и веду студентов от первых шагов до уровня junior-разработчика, готового к работе',
    '> Teaching others is one of the most powerful ways to grow as a developer yourself.':
      '<span class="m">&gt;</span> Учить других — один из лучших способов вырасти как разработчик самому.',
    '# Education': '# Образование',
    '**Lomonosov Moscow State University (MSU)**': '**МГУ имени М. В. Ломоносова**',
    "Bachelor's degree, Applied Mathematics and Computer Science":
      'Бакалавриат, прикладная математика и информатика',
    'graduated in 2017': 'выпуск 2017 года',
    Certificates: 'Сертификаты',
    '"May 2026"': '"май 2026"',
    '"Mar 2026"': '"мар 2026"',
    '"Jun 2025"': '"июн 2025"',
    '"May 2025"': '"май 2025"',
    '"Nov 2023"': '"ноя 2023"',
    Russian: 'Русский',
    Uzbek: 'Узбекский',
    English: 'Английский',
    Native: 'родной',
    'B2, Upper Intermediate': 'B2, выше среднего',

    // ---------- contact.ts ----------
    "// Let's get in touch.": '// Давайте свяжемся.',
    '▶ Write an email': '▶ Написать письмо',
    'Copy email': 'Скопировать email',
    '// Or write me right here and push it to my inbox:':
      '// Или напишите прямо здесь и отправьте мне через push:',
    'Your message': 'Ваше сообщение',
    'Hi Nazima! I would like to talk about…': 'Здравствуйте, Назима! Хочу обсудить…',

    // ---------- Resume view (src/js/plain.js) ----------
    Sections: 'Разделы',
    About: 'Обо мне',
    Projects: 'Проекты',
    Mentoring: 'Менторство',
    Education: 'Образование',
    Languages: 'Языки',
    Contact: 'Контакты',
    'Right now': 'Сейчас',
    'Source code': 'Исходный код',
    verify: 'проверить',
    Location: 'Город',
    'Write me an email': 'Написать мне письмо',
    'Developer view': 'Редактор',
    'Back to top': 'Наверх',
    'This is the resume view of a portfolio built like a code editor.':
      'Это портфолио также можно посмотреть в интерактивном редакторе.',
    'Open the editor view': 'Открыть вид редактора',
    'Not a developer? The same resume is also a regular page.':
      'Не разработчик? Это же резюме есть в виде обычной страницы.',
    'Open resume view': 'Открыть резюме',
    Close: 'Закрыть',
    'Programming languages': 'Языки программирования',
    Frameworks: 'Фреймворки',
    'UI libraries': 'UI-библиотеки',
    Styling: 'Стили',
    Forms: 'Формы',
    Testing: 'Тестирование',
    Performance: 'Производительность',
    'Data and APIs': 'Данные и API',
    Tooling: 'Инструменты',
    Practices: 'Практики',
    'Learning now': 'Изучаю сейчас',
    '// hands-on, in progress': '// на практике, в процессе',
  };
})();
