/**
 * HTML5 Dictionary & Monaco Autocomplete Provider
 * Includes 110+ W3C/WHATWG tags, void elements, global/contextual attributes and snippets.
 */

export const VOID_ELEMENTS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link',
  'meta', 'param', 'source', 'track', 'wbr', '!doctype'
]);

export const HTML5_TAGS = [
  // Root & Metadata
  { tag: 'html', doc: 'Корневой элемент HTML-документа', void: false },
  { tag: 'head', doc: 'Контейнер метаданных документа (title, meta, link, script)', void: false },
  { tag: 'title', doc: 'Заголовок веб-страницы во вкладке браузера', void: false },
  { tag: 'base', doc: 'Базовый URL для всех относительных ссылок', void: true },
  { tag: 'link', doc: 'Связь с внешними ресурсами (CSS, favicon, preload)', void: true, snippet: '<link rel="${1:stylesheet}" href="${2:style.css}" />' },
  { tag: 'meta', doc: 'Метаданные документа (charset, viewport, SEO)', void: true, snippet: '<meta name="${1:viewport}" content="${2:width=device-width, initial-scale=1.0}" />' },
  { tag: 'style', doc: 'Встроенные CSS-стили', void: false, snippet: '<style>\n  ${0}\n</style>' },

  // Sections
  { tag: 'body', doc: 'Тело документа со всем отображаемым содержимым', void: false },
  { tag: 'article', doc: 'Самостоятельный блок содержимого (статья, пост, новость)', void: false },
  { tag: 'section', doc: 'Тематический раздел документа', void: false },
  { tag: 'nav', doc: 'Раздел с навигационными ссылками', void: false },
  { tag: 'aside', doc: 'Боковая панель или блок косвенного контента', void: false },
  { tag: 'h1', doc: 'Заголовок 1-го уровня (главный заголовок страницы)', void: false, snippet: '<h1>${1:Заголовок}</h1>' },
  { tag: 'h2', doc: 'Заголовок 2-го уровня', void: false, snippet: '<h2>${1:Подзаголовок}</h2>' },
  { tag: 'h3', doc: 'Заголовок 3-го уровня', void: false, snippet: '<h3>${1:Раздел}</h3>' },
  { tag: 'h4', doc: 'Заголовок 4-го уровня', void: false, snippet: '<h4>${1:Подраздел}</h4>' },
  { tag: 'h5', doc: 'Заголовок 5-го уровня', void: false, snippet: '<h5>${1:Заголовок 5}</h5>' },
  { tag: 'h6', doc: 'Заголовок 6-го уровня', void: false, snippet: '<h6>${1:Заголовок 6}</h6>' },
  { tag: 'header', doc: 'Вводная часть или шапка страницы/раздела', void: false },
  { tag: 'footer', doc: 'Подвал страницы или раздела (копирайт, ссылки)', void: false },
  { tag: 'address', doc: 'Контактная информация автора или организации', void: false },
  { tag: 'main', doc: 'Основное уникальное содержимое страницы', void: false },

  // Grouping
  { tag: 'p', doc: 'Текстовый параграф (абзац)', void: false, snippet: '<p>${1:Текст}</p>' },
  { tag: 'hr', doc: 'Тематический разделитель (горизонтальная линия)', void: true, snippet: '<hr class="${1:my-4 border-gray-700}" />' },
  { tag: 'pre', doc: 'Блок предварительно отформатированного текста', void: false },
  { tag: 'blockquote', doc: 'Цитата из внешнего источника', void: false, snippet: '<blockquote cite="${1}">\n  ${0}\n</blockquote>' },
  { tag: 'ol', doc: 'Нумерованный список', void: false, snippet: '<ol class="${1}">\n  <li>${0}</li>\n</ol>' },
  { tag: 'ul', doc: 'Маркированный список', void: false, snippet: '<ul class="${1}">\n  <li>${0}</li>\n</ul>' },
  { tag: 'menu', doc: 'Список команд меню или тулбара', void: false },
  { tag: 'li', doc: 'Элемент списка', void: false, snippet: '<li>${0}</li>' },
  { tag: 'dl', doc: 'Список определений/терминов', void: false },
  { tag: 'dt', doc: 'Термин в списке определений', void: false },
  { tag: 'dd', doc: 'Описание термина в списке определений', void: false },
  { tag: 'figure', doc: 'Автономный медиа-элемент с подписью', void: false },
  { tag: 'figcaption', doc: 'Подпись к элементу <figure>', void: false },
  { tag: 'div', doc: 'Универсальный блочный контейнер', void: false, snippet: '<div class="${1}">${0}</div>' },

  // Text-level Semantics
  { tag: 'a', doc: 'Гиперссылка на страницу, якорь или ресурс', void: false, snippet: '<a href="${1:#}" class="${2}">${0:Ссылка}</a>' },
  { tag: 'em', doc: 'Логическое ударение / акцент (курсив)', void: false },
  { tag: 'strong', doc: 'Важный текст (полужирный)', void: false },
  { tag: 'small', doc: 'Второстепенный текст / мелкий шрифт', void: false },
  { tag: 's', doc: 'Зачёркнутый неактуальный текст', void: false },
  { tag: 'cite', doc: 'Ссылка на название произведения/источника', void: false },
  { tag: 'q', doc: 'Краткая строчная цитата', void: false },
  { tag: 'dfn', doc: 'Определяемый термин', void: false },
  { tag: 'abbr', doc: 'Аббревиатура или акроним', void: false, snippet: '<abbr title="${1:Расшифровка}">${2:АББР}</abbr>' },
  { tag: 'ruby', doc: 'Контейнер для восточноазиатских аннотаций руби', void: false },
  { tag: 'rt', doc: 'Текст аннотации руби', void: false },
  { tag: 'rp', doc: 'Скобки для браузеров без поддержки ruby', void: false },
  { tag: 'data', doc: 'Машиночитаемое значение для текста', void: false, snippet: '<data value="${1}">${2}</data>' },
  { tag: 'time', doc: 'Дата или время в машиночитаемом формате', void: false, snippet: '<time datetime="${1}">${2}</time>' },
  { tag: 'code', doc: 'Фрагмент программного кода', void: false, snippet: '<code>${1}</code>' },
  { tag: 'var', doc: 'Переменная в математике или программировании', void: false },
  { tag: 'samp', doc: 'Пример вывода компьютерной программы', void: false },
  { tag: 'kbd', doc: 'Ввод с клавиатуры пользователем', void: false, snippet: '<kbd>${1:Ctrl}</kbd>' },
  { tag: 'sub', doc: 'Нижний индекс', void: false },
  { tag: 'sup', doc: 'Верхний индекс / степень', void: false },
  { tag: 'i', doc: 'Курсив / иконка', void: false },
  { tag: 'b', doc: 'Полужирный текст', void: false },
  { tag: 'u', doc: 'Подчёркнутый текст', void: false },
  { tag: 'mark', doc: 'Выделенный / подсвеченный текст', void: false },
  { tag: 'bdi', doc: 'Изоляция двунаправленного текста (LTR/RTL)', void: false },
  { tag: 'bdo', doc: 'Явное переопределение направления текста', void: false },
  { tag: 'span', doc: 'Универсальный строчный контейнер', void: false, snippet: '<span class="${1}">${0}</span>' },
  { tag: 'br', doc: 'Перенос строки', void: true, snippet: '<br />' },
  { tag: 'wbr', doc: 'Возможная точка переноса длинного слова', void: true },

  // Edits
  { tag: 'ins', doc: 'Добавленный текст (редактирование)', void: false },
  { tag: 'del', doc: 'Удалённый текст (редактирование)', void: false },

  // Embedded Content
  { tag: 'picture', doc: 'Контейнер адаптивных изображений (<source> + <img>)', void: false },
  { tag: 'source', doc: 'Источник медиа для <picture>, <video> или <audio>', void: true, snippet: '<source srcset="${1}" type="${2}" />' },
  { tag: 'img', doc: 'Изображение', void: true, snippet: '<img src="${1}" alt="${2}" class="${3}" />' },
  { tag: 'iframe', doc: 'Встроенный фрейм другой веб-страницы', void: false, snippet: '<iframe src="${1}" title="${2}" class="w-full h-64 border-0"></iframe>' },
  { tag: 'embed', doc: 'Интеграция внешнего плагина или контента', void: true },
  { tag: 'object', doc: 'Внешний объект (PDF, Flash, SVG)', void: false },
  { tag: 'param', doc: 'Параметр объекта <object>', void: true },
  { tag: 'video', doc: 'Видеопроигрыватель', void: false, snippet: '<video src="${1}" controls class="${2}"></video>' },
  { tag: 'audio', doc: 'Аудиопроигрыватель', void: false, snippet: '<audio src="${1}" controls></audio>' },
  { tag: 'track', doc: 'Текстовая дорожка (субтитры, подписи)', void: true, snippet: '<track kind="${1:subtitles}" src="${2}" srclang="${3:ru}" label="${4:Русский}" />' },
  { tag: 'map', doc: 'Карта клиентских ссылок на изображении', void: false },
  { tag: 'area', doc: 'Интерактивная область на карте <map>', void: true },

  // Tabular Data
  { tag: 'table', doc: 'HTML таблица данных', void: false, snippet: '<table class="min-w-full divide-y divide-gray-700">\n  <thead>\n    <tr>\n      <th>${1:Колонка}</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>${0}</td>\n    </tr>\n  </tbody>\n</table>' },
  { tag: 'caption', doc: 'Заголовок таблицы', void: false },
  { tag: 'colgroup', doc: 'Группа колонок таблицы для стилизации', void: false },
  { tag: 'col', doc: 'Колонка в таблице', void: true },
  { tag: 'tbody', doc: 'Тело таблицы', void: false },
  { tag: 'thead', doc: 'Шапка таблицы', void: false },
  { tag: 'tfoot', doc: 'Подвал таблицы', void: false },
  { tag: 'tr', doc: 'Строка таблицы', void: false, snippet: '<tr>\n  <td>${0}</td>\n</tr>' },
  { tag: 'td', doc: 'Ячейка таблицы', void: false, snippet: '<td>${0}</td>' },
  { tag: 'th', doc: 'Заголовочная ячейка таблицы', void: false, snippet: '<th>${0}</th>' },

  // Forms
  { tag: 'form', doc: 'Форма для ввода и отправки данных', void: false, snippet: '<form action="${1}" method="${2:POST}" class="${3:space-y-4}">\n  ${0}\n</form>' },
  { tag: 'label', doc: 'Подпись к полю формы', void: false, snippet: '<label for="${1}" class="block text-sm font-medium mb-1">${2:Подпись}</label>' },
  { tag: 'input', doc: 'Поле ввода формы', void: true, snippet: '<input type="${1:text}" id="${2}" name="${3:$2}" placeholder="${4}" class="w-full px-3 py-2 border rounded-lg bg-gray-800 text-white border-gray-700" />' },
  { tag: 'button', doc: 'Интерактивная кнопка', void: false, snippet: '<button type="${1:button}" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium transition ${2}">${0:Кнопка}</button>' },
  { tag: 'select', doc: 'Выпадающий список вариантов', void: false, snippet: '<select name="${1}" class="px-3 py-2 border rounded-lg bg-gray-800 text-white border-gray-700">\n  <option value="${2}">${3:Вариант}</option>\n</select>' },
  { tag: 'datalist', doc: 'Набор предустановленных вариантов для <input>', void: false },
  { tag: 'optgroup', doc: 'Группа вариантов внутри <select>', void: false },
  { tag: 'option', doc: 'Вариант выбора внутри <select> или <datalist>', void: false, snippet: '<option value="${1}">${2:Текст}</option>' },
  { tag: 'textarea', doc: 'Многострочное поле ввода текста', void: false, snippet: '<textarea name="${1}" rows="${2:4}" class="w-full px-3 py-2 border rounded-lg bg-gray-800 text-white border-gray-700" placeholder="${3}"></textarea>' },
  { tag: 'output', doc: 'Результат вычисления или действия пользователя', void: false },
  { tag: 'progress', doc: 'Индикатор выполнения задачи', void: false, snippet: '<progress value="${1:50}" max="100"></progress>' },
  { tag: 'meter', doc: 'Скалярное измерение в известном диапазоне', void: false },
  { tag: 'fieldset', doc: 'Группа связанных полей формы', void: false },
  { tag: 'legend', doc: 'Заголовок группы полей <fieldset>', void: false },

  // Interactive
  { tag: 'details', doc: 'Раскрывающийся блок деталей', void: false, snippet: '<details class="p-3 border rounded-lg">\n  <summary class="font-medium cursor-pointer">${1:Подробнее}</summary>\n  <p class="mt-2 text-sm text-gray-400">${0}</p>\n</details>' },
  { tag: 'summary', doc: 'Заголовок блока <details>', void: false },
  { tag: 'dialog', doc: 'Модальное или немодальное диалоговое окно', void: false, snippet: '<dialog class="p-6 rounded-2xl bg-gray-800 text-white border border-gray-700 shadow-2xl">\n  <h3 class="text-lg font-bold mb-2">${1:Заголовок}</h3>\n  <p class="mb-4">${2:Текст диалога}</p>\n  <button onclick="this.closest(\'dialog\').close()" class="px-4 py-2 bg-gray-700 rounded-lg">Закрыть</button>\n</dialog>' },

  // Scripting & Components
  { tag: 'script', doc: 'Клиентский JavaScript сценарий', void: false, snippet: '<script>\n  ${0}\n</script>' },
  { tag: 'noscript', doc: 'Контент для пользователей с отключенным JS', void: false },
  { tag: 'template', doc: 'Шаблон HTML, не отображаемый до инстанцирования JS', void: false },
  { tag: 'slot', doc: 'Точка вставки контента в Shadow DOM веб-компонента', void: false },
  { tag: 'canvas', doc: 'Холст для отрисовки графики и анимаций через JS', void: false, snippet: '<canvas width="${1:400}" height="${2:300}" class="${3}"></canvas>' },
  { tag: 'svg', doc: 'Масштабируемая векторная графика SVG', void: false, snippet: '<svg width="${1:24}" height="${2:24}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">\n  ${0}\n</svg>' },
  { tag: 'math', doc: 'Математическая разметка MathML', void: false }
];

export const COMMON_ATTRIBUTES = [
  // Global
  { name: 'id', doc: 'Уникальный идентификатор элемента в DOM' },
  { name: 'class', doc: 'Список CSS-классов через пробел' },
  { name: 'style', doc: 'Встроенные CSS-стили элемента' },
  { name: 'title', doc: 'Всплывающая подсказка браузера при наведении' },
  { name: 'lang', doc: 'Язык содержимого (например, "ru", "en")' },
  { name: 'dir', doc: 'Направление текста ("ltr", "rtl", "auto")' },
  { name: 'hidden', doc: 'Скрывает элемент со страницы' },
  { name: 'tabindex', doc: 'Порядок фокуса клавиатуры (-1, 0, 1...)' },
  { name: 'contenteditable', doc: 'Делает текст элемента редактируемым пользователем' },
  { name: 'spellcheck', doc: 'Включает или выключает проверку правописания' },
  { name: 'draggable', doc: 'Разрешает перетаскивание элемента мышью' },
  { name: 'role', doc: 'ARIA-роль элемента для доступности (кнопка, диалог и т.д.)' },
  { name: 'aria-label', doc: 'Текстовая метка элемента для скринридеров' },
  { name: 'aria-hidden', doc: 'Скрывает элемент от скринридеров ("true", "false")' },
  { name: 'aria-expanded', doc: 'Указывает состояние раскрытия интерактивного блока' },
  { name: 'aria-live', doc: 'Приоритет озвучивания динамических обновлений ("polite", "assertive")' },
  { name: 'aria-describedby', doc: 'ID элемента с описанием для скринридера' },

  // Forms / Controls
  { name: 'type', doc: 'Тип поля ввода / кнопки (text, email, password, submit, button и др.)' },
  { name: 'name', doc: 'Имя поля при отправке формы' },
  { name: 'value', doc: 'Текущее значение поля ввода' },
  { name: 'placeholder', doc: 'Подсказка внутри пустого поля ввода' },
  { name: 'required', doc: 'Обязательное для заполнения поле' },
  { name: 'disabled', doc: 'Блокирует элемент и запрещает взаимодействие' },
  { name: 'readonly', doc: 'Запрещает редактирование, сохраняя выделение' },
  { name: 'checked', doc: 'Флаг выбора для checkbox или radio' },
  { name: 'selected', doc: 'Флаг выбранного пункта <option>' },
  { name: 'action', doc: 'URL адрес обработчика формы' },
  { name: 'method', doc: 'HTTP метод отправки формы ("POST", "GET")' },
  { name: 'enctype', doc: 'Тип кодирования формы (multipart/form-data, application/x-www-form-urlencoded)' },
  { name: 'autocomplete', doc: 'Управление автозаполнением браузера ("on", "off", "current-password")' },
  { name: 'autofocus', doc: 'Автоматический фокус при загрузке страницы' },
  { name: 'pattern', doc: 'Регулярное выражение для валидации поля' },
  { name: 'min', doc: 'Минимальное числовое значение или дата' },
  { name: 'max', doc: 'Максимальное числовое значение или дата' },
  { name: 'step', doc: 'Шаг изменения числового значения' },
  { name: 'for', doc: 'ID связанного поля ввода для <label>' },
  { name: 'rows', doc: 'Количество видимых строк в <textarea>' },
  { name: 'cols', doc: 'Количество колонок в <textarea>' },

  // Links & Media
  { name: 'href', doc: 'Целевой URL ссылки или ресурса' },
  { name: 'src', doc: 'URL медиа-файла или скрипта' },
  { name: 'alt', doc: 'Альтернативный текст изображения для доступности' },
  { name: 'target', doc: 'Контекст открытия ссылки ("_blank", "_self", "_parent")' },
  { name: 'rel', doc: 'Связь ссылки ("noopener noreferrer", "stylesheet", "icon")' },
  { name: 'width', doc: 'Ширина элемента в пикселях' },
  { name: 'height', doc: 'Высота элемента в пикселях' },
  { name: 'loading', doc: 'Ленивая загрузка ресурсов ("lazy", "eager")' },
  { name: 'srcset', doc: 'Список адаптивных изображений под разрешение экрана' },
  { name: 'sizes', doc: 'Размеры медиа для выбора из srcset' },
  { name: 'poster', doc: 'Изображение-заставка перед запуском видео' },
  { name: 'controls', doc: 'Отображает стандартные элементы управления медиа' },
  { name: 'autoplay', doc: 'Автоматическое воспроизведение медиа' },
  { name: 'loop', doc: 'Зацикленное воспроизведение' },
  { name: 'muted', doc: 'Отключение звука по умолчанию' },
  { name: 'charset', doc: 'Кодировка документа (обычно "UTF-8")' }
];

export const HTML_SNIPPETS = [
  {
    label: 'html5',
    documentation: 'Полноценный HTML5 шаблон с Tailwind CSS CDN и мета-тегами',
    insertText: '<!DOCTYPE html>\n<html lang="ru">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>${1:Document}</title>\n  <script src="https://cdn.tailwindcss.com"></script>\n</head>\n<body class="bg-gray-900 text-white min-h-screen p-8">\n  <header class="max-w-4xl mx-auto mb-8">\n    <h1 class="text-3xl font-bold mb-2">${2:Привет, мир!}</h1>\n    <p class="text-gray-400">${3:Создано в Config Studio Web DevKit}</p>\n  </header>\n  <main class="max-w-4xl mx-auto">\n    ${0}\n  </main>\n</body>\n</html>'
  },
  {
    label: 'form-post',
    documentation: 'HTML форма с методом POST, полями и кнопкой отправки',
    insertText: '<form action="${1:/api/submit}" method="POST" class="space-y-4 max-w-md">\n  <div>\n    <label for="${2:email}" class="block text-sm font-medium mb-1">${3:Email}</label>\n    <input type="email" id="${2:email}" name="${2:email}" required class="w-full px-3 py-2 border rounded-lg bg-gray-800 text-white border-gray-700" placeholder="user@example.com" />\n  </div>\n  <button type="submit" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium transition shadow-lg">\n    ${4:Отправить}\n  </button>\n</form>'
  },
  {
    label: 'card-tailwind',
    documentation: 'Карточка с тенью, скруглением и заголовком на Tailwind',
    insertText: '<div class="p-6 bg-gray-800/80 border border-gray-700/60 rounded-2xl shadow-xl backdrop-blur-sm">\n  <h3 class="text-lg font-bold text-white mb-2">${1:Заголовок карточки}</h3>\n  <p class="text-gray-300 text-sm mb-4">${2:Описание или текст карточки...}</p>\n  <div class="flex items-center gap-3">\n    ${0}\n  </div>\n</div>'
  },
  {
    label: 'nav-bar',
    documentation: 'Адаптивная навигационная панель (Navbar)',
    insertText: '<nav class="flex items-center justify-between px-6 py-4 bg-gray-800/90 border-b border-gray-700">\n  <div class="text-lg font-bold text-white flex items-center gap-2">\n    <span>🚀</span>\n    <span>${1:Логотип}</span>\n  </div>\n  <div class="flex items-center gap-4 text-sm text-gray-300">\n    <a href="${2:#}" class="hover:text-white transition">Главная</a>\n    <a href="${3:#}" class="hover:text-white transition">Возможности</a>\n    <a href="${4:#}" class="hover:text-white transition">Контакты</a>\n  </div>\n</nav>'
  }
];

export function createHtmlCompletionProvider() {
  return {
    triggerCharacters: ['<', '!', ' ', '.', ':', '-'],
    provideCompletionItems: function(model, position) {
      const monaco = (typeof window !== 'undefined' && window.ConfigStudio) ? window.ConfigStudio.getMonaco() : null;
      const snippetKind = monaco ? monaco.languages.CompletionItemKind.Snippet : 27;
      const propertyKind = monaco ? monaco.languages.CompletionItemKind.Property : 10;
      const tagKind = monaco ? monaco.languages.CompletionItemKind.Keyword : 14;

      const lineContent = model.getLineContent(position.lineNumber);
      const textUntilPosition = lineContent.substring(0, position.column - 1);
      const word = typeof model.getWordUntilPosition === 'function'
        ? model.getWordUntilPosition(position)
        : { startColumn: position.column, endColumn: position.column, word: '' };
      const hasLeadingLt = word.startColumn > 1 && lineContent[word.startColumn - 2] === '<';

      const wordRange = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: position.column
      };
      const tagRange = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: hasLeadingLt ? word.startColumn - 1 : word.startColumn,
        endColumn: position.column
      };

      const suggestions = [];

      // 1. Snippets (html5, form-post, card-tailwind, nav-bar)
      if (!hasLeadingLt) {
        for (const s of HTML_SNIPPETS) {
          suggestions.push({
            label: s.label,
            kind: snippetKind,
            range: wordRange,
            insertText: s.insertText,
            insertTextRules: 4, // InsertAsSnippet
            documentation: s.documentation
          });
        }
      }

      // Check context: are we inside a tag attribute or typing a tag name?
      const insideTagMatch = textUntilPosition.match(/<([a-zA-Z0-9\-]+)([^>]*)$/);

      if (insideTagMatch) {
        const afterTag = insideTagMatch[2];
        const isTypingAttr = /\s+[a-zA-Z0-9\-]*$/.test(afterTag);

        if (isTypingAttr) {
          // Suggest attributes
          const attrSuggestions = [];
          for (const attr of COMMON_ATTRIBUTES) {
            attrSuggestions.push({
              label: attr.name,
              kind: propertyKind,
              range: wordRange,
              insertText: `${attr.name}="\${1}"`,
              insertTextRules: 4,
              documentation: attr.doc
            });
          }
          return { suggestions: attrSuggestions };
        }
      }

      // 2. HTML Tags completions
      for (const item of HTML5_TAGS) {
        const snippetText = item.snippet
          ? item.snippet
          : (item.void ? `<${item.tag} />` : `<${item.tag}>\${0}</${item.tag}>`);

        if (hasLeadingLt) {
          suggestions.push({
            label: `<${item.tag}>`,
            filterText: `<${item.tag}`,
            kind: tagKind,
            range: tagRange,
            insertText: snippetText,
            insertTextRules: 4,
            documentation: `${item.doc}${item.void ? ' (пустой самозакрывающийся тег)' : ''}`
          });
        } else {
          suggestions.push({
            label: item.tag,
            kind: tagKind,
            range: wordRange,
            insertText: snippetText,
            insertTextRules: 4,
            documentation: `${item.doc}${item.void ? ' (пустой самозакрывающийся тег)' : ''}`
          });
        }
      }

      return { suggestions };
    }
  };
}
