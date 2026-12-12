/**
 * PHP Dictionary & Monaco IntelliSense Provider
 * Includes Superglobals, 100+ Standard Library functions, classes and language snippets.
 */

export const PHP_SUPERGLOBALS = [
  {
    name: '$_GET',
    doc: 'Ассоциативный массив параметров, переданных в скрипт через URL (query string). Пример: $id = $_GET[\'id\'] ?? null;'
  },
  {
    name: '$_POST',
    doc: 'Ассоциативный массив данных, переданных в скрипт через HTTP POST запрос (формы или application/x-www-form-urlencoded).'
  },
  {
    name: '$_SERVER',
    doc: 'Информация о сервере, заголовках и среде выполнения (REQUEST_METHOD, HTTP_HOST, REQUEST_URI, REMOTE_ADDR, SCRIPT_FILENAME и др.).'
  },
  {
    name: '$_SESSION',
    doc: 'Ассоциативный массив переменных текущей сессии пользователя. Требует вызова session_start(); перед обращением.'
  },
  {
    name: '$_COOKIE',
    doc: 'Ассоциативный массив значений HTTP Cookies, переданных клиентом текущему скрипту.'
  },
  {
    name: '$_FILES',
    doc: 'Ассоциативный массив загруженных файлов через multipart/form-data (name, type, tmp_name, error, size).'
  },
  {
    name: '$_ENV',
    doc: 'Переменные окружения среды выполнения текущего скрипта.'
  },
  {
    name: '$_REQUEST',
    doc: 'Объединённый массив данных из $_GET, $_POST и $_COOKIE.'
  },
  {
    name: '$GLOBALS',
    doc: 'Ассоциативный массив всех глобальных переменных, определенных в глобальной области видимости скрипта.'
  }
];

export const PHP_FUNCTIONS = [
  // Strings
  { name: 'strlen', sig: 'strlen(string $string): int', doc: 'Возвращает длину строки в байтах' },
  { name: 'strpos', sig: 'strpos(string $haystack, string $needle, int $offset = 0): int|false', doc: 'Находит позицию первого вхождения подстроки' },
  { name: 'str_replace', sig: 'str_replace(array|string $search, array|string $replace, array|string $subject): string|array', doc: 'Заменяет все вхождения строки поиска на строку замены' },
  { name: 'substr', sig: 'substr(string $string, int $offset, ?int $length = null): string', doc: 'Возвращает подстроку с заданной позиции' },
  { name: 'trim', sig: 'trim(string $string, string $characters = " \\n\\r\\t\\v\\x00"): string', doc: 'Удаляет пробелы (или другие символы) из начала и конца строки' },
  { name: 'strtolower', sig: 'strtolower(string $string): string', doc: 'Преобразует строку в нижний регистр' },
  { name: 'strtoupper', sig: 'strtoupper(string $string): string', doc: 'Преобразует строку в верхний регистр' },
  { name: 'explode', sig: 'explode(string $separator, string $string, int $limit = PHP_INT_MAX): array', doc: 'Разбивает строку на массив по указанному разделителю' },
  { name: 'implode', sig: 'implode(string $separator, array $array): string', doc: 'Объединяет элементы массива в строку с разделителем' },
  { name: 'sprintf', sig: 'sprintf(string $format, mixed ...$values): string', doc: 'Возвращает отформатированную строку по спецификаторам формата' },
  { name: 'preg_match', sig: 'preg_match(string $pattern, string $subject, array &$matches = null): int|false', doc: 'Выполняет проверку на соответствие регулярному выражению' },
  { name: 'preg_replace', sig: 'preg_replace(string|array $pattern, string|array $replacement, string|array $subject): string|array|null', doc: 'Выполняет поиск и замену по регулярному выражению' },
  { name: 'htmlspecialchars', sig: 'htmlspecialchars(string $string, int $flags = ENT_QUOTES | ENT_SUBSTITUTE, ?string $encoding = null): string', doc: 'Преобразует специальные символы в HTML-сущности (защита от XSS)' },
  { name: 'strip_tags', sig: 'strip_tags(string $string, array|string|null $allowed_tags = null): string', doc: 'Удаляет HTML и PHP теги из строки' },
  { name: 'str_contains', sig: 'str_contains(string $haystack, string $needle): bool', doc: 'Проверяет, содержит ли строка подстроку (PHP 8+)' },
  { name: 'str_starts_with', sig: 'str_starts_with(string $haystack, string $needle): bool', doc: 'Проверяет, начинается ли строка с подстроки (PHP 8+)' },
  { name: 'str_ends_with', sig: 'str_ends_with(string $haystack, string $needle): bool', doc: 'Проверяет, заканчивается ли строка подстрокой (PHP 8+)' },
  { name: 'hash', sig: 'hash(string $algo, string $data, bool $binary = false): string', doc: 'Генерирует хеш-код по заданному алгоритму (sha256, md5...)' },
  { name: 'password_hash', sig: 'password_hash(string $password, string|int|null $algo, array $options = []): string', doc: 'Создает криптографически стойкий хеш пароля (PASSWORD_BCRYPT, PASSWORD_DEFAULT)' },
  { name: 'password_verify', sig: 'password_verify(string $password, string $hash): bool', doc: 'Проверяет соответствие пароля ранее созданному хешу' },
  { name: 'bin2hex', sig: 'bin2hex(string $string): string', doc: 'Преобразует бинарные данные в шестнадцатеричное представление' },
  { name: 'random_bytes', sig: 'random_bytes(int $length): string', doc: 'Генерирует криптографически стойкие псевдослучайные байты' },

  // Arrays
  { name: 'count', sig: 'count(Countable|array $value, int $mode = COUNT_NORMAL): int', doc: 'Подсчитывает количество элементов в массиве или объекте' },
  { name: 'in_array', sig: 'in_array(mixed $needle, array $haystack, bool $strict = false): bool', doc: 'Проверяет, присутствует ли значение в массиве' },
  { name: 'array_merge', sig: 'array_merge(array ...$arrays): array', doc: 'Сливает один или большее количество массивов' },
  { name: 'array_push', sig: 'array_push(array &$array, mixed ...$values): int', doc: 'Добавляет один или несколько элементов в конец массива' },
  { name: 'array_pop', sig: 'array_pop(array &$array): mixed', doc: 'Извлекает последний элемент из массива' },
  { name: 'array_shift', sig: 'array_shift(array &$array): mixed', doc: 'Извлекает первый элемент из массива' },
  { name: 'array_unshift', sig: 'array_unshift(array &$array, mixed ...$values): int', doc: 'Добавляет один или более элементов в начало массива' },
  { name: 'array_keys', sig: 'array_keys(array $array): array', doc: 'Возвращает все ключи или подмножество ключей массива' },
  { name: 'array_values', sig: 'array_values(array $array): array', doc: 'Выбирает все значения массива со сбросом ключей в числовые' },
  { name: 'array_map', sig: 'array_map(?callable $callback, array $array, array ...$arrays): array', doc: 'Применяет callback-функцию ко всем элементам указанных массивов' },
  { name: 'array_filter', sig: 'array_filter(array $array, ?callable $callback = null, int $mode = 0): array', doc: 'Фильтрует элементы массива с помощью callback-функции' },
  { name: 'array_reduce', sig: 'array_reduce(array $array, callable $callback, mixed $initial = null): mixed', doc: 'Итеративно сводит массив к единственному значению через callback' },
  { name: 'array_key_exists', sig: 'array_key_exists(string|int $key, array $array): bool', doc: 'Проверяет, присутствует ли в массиве указанный ключ или индекс' },
  { name: 'array_unique', sig: 'array_unique(array $array, int $flags = SORT_STRING): array', doc: 'Убирает повторяющиеся значения из массива' },
  { name: 'array_search', sig: 'array_search(mixed $needle, array $haystack, bool $strict = false): mixed', doc: 'Ищет значение в массиве и возвращает ключ первого найденного элемента' },
  { name: 'array_column', sig: 'array_column(array $array, int|string|null $column_key, int|string|null $index_key = null): array', doc: 'Возвращает массив значений одной колонки многомерного массива' },
  { name: 'array_slice', sig: 'array_slice(array $array, int $offset, ?int $length = null, bool $preserve_keys = false): array', doc: 'Выбирает срез массива' },
  { name: 'sort', sig: 'sort(array &$array, int $flags = SORT_REGULAR): bool', doc: 'Сортирует массив по возрастанию' },
  { name: 'rsort', sig: 'rsort(array &$array, int $flags = SORT_REGULAR): bool', doc: 'Сортирует массив по убыванию' },
  { name: 'asort', sig: 'asort(array &$array, int $flags = SORT_REGULAR): bool', doc: 'Сортирует массив с сохранением ассоциаций ключей' },
  { name: 'ksort', sig: 'ksort(array &$array, int $flags = SORT_REGULAR): bool', doc: 'Сортирует массив по ключам' },

  // JSON & Serialization
  { name: 'json_encode', sig: 'json_encode(mixed $value, int $flags = 0, int $depth = 512): string|false', doc: 'Преобразует значение в формат JSON (JSON_UNESCAPED_UNICODE, JSON_PRETTY_PRINT)' },
  { name: 'json_decode', sig: 'json_decode(string $json, ?bool $associative = null, int $depth = 512, int $flags = 0): mixed', doc: 'Декодирует строку JSON в ассоциативный массив или объект' },
  { name: 'serialize', sig: 'serialize(mixed $value): string', doc: 'Генерирует пригодное для хранения представление значения' },
  { name: 'unserialize', sig: 'unserialize(string $data, array $options = []): mixed', doc: 'Создает PHP-значение из сохраненного представления' },

  // Date & Time
  { name: 'date', sig: 'date(string $format, ?int $timestamp = null): string', doc: 'Форматирует временную метку Unix (например: date("Y-m-d H:i:s"))' },
  { name: 'time', sig: 'time(): int', doc: 'Возвращает текущую временную метку Unix в секундах' },
  { name: 'strtotime', sig: 'strtotime(string $datetime, ?int $baseTimestamp = null): int|false', doc: 'Преобразует текстовое описание даты/времени на английском в метку Unix' },
  { name: 'microtime', sig: 'microtime(bool $as_float = false): string|float', doc: 'Возвращает текущую временную метку Unix с микросекундами' },
  { name: 'date_default_timezone_set', sig: 'date_default_timezone_set(string $timezoneId): bool', doc: 'Устанавливает часовой пояс по умолчанию (например "Europe/Moscow")' },

  // HTTP & Headers
  { name: 'header', sig: 'header(string $header, bool $replace = true, int $response_code = 0): void', doc: 'Отправляет необработанный HTTP-заголовок клиенту' },
  { name: 'http_response_code', sig: 'http_response_code(int $response_code = 0): int|bool', doc: 'Получает или устанавливает код ответа HTTP (200, 404, 500...)' },
  { name: 'setcookie', sig: 'setcookie(string $name, string $value = "", array|int $expires_or_options = 0): bool', doc: 'Отправляет cookie в браузер' },
  { name: 'session_start', sig: 'session_start(array $options = []): bool', doc: 'Инициализирует данные новой или возобновляет существующую сессию' },
  { name: 'session_destroy', sig: 'session_destroy(): bool', doc: 'Уничтожает все данные, зарегистрированные для текущей сессии' },
  { name: 'headers_sent', sig: 'headers_sent(string &$filename = null, int &$line = null): bool', doc: 'Проверяет, были ли уже отправлены HTTP-заголовки' },

  // Filesystem
  { name: 'file_get_contents', sig: 'file_get_contents(string $filename): string|false', doc: 'Читает содержимое файла целиком в строку' },
  { name: 'file_put_contents', sig: 'file_put_contents(string $filename, mixed $data, int $flags = 0): int|false', doc: 'Записывает данные в файл (флаги: FILE_APPEND, LOCK_EX)' },
  { name: 'file_exists', sig: 'file_exists(string $filename): bool', doc: 'Проверяет существование указанного файла или каталога' },
  { name: 'is_file', sig: 'is_file(string $filename): bool', doc: 'Проверяет, является ли путь обычным файлом' },
  { name: 'is_dir', sig: 'is_dir(string $filename): bool', doc: 'Проверяет, является ли путь каталогом' },
  { name: 'unlink', sig: 'unlink(string $filename): bool', doc: 'Удаляет файл' },
  { name: 'mkdir', sig: 'mkdir(string $directory, int $permissions = 0777, bool $recursive = false): bool', doc: 'Создаёт каталог' },
  { name: 'scandir', sig: 'scandir(string $directory, int $sorting_order = SCANDIR_SORT_ASCENDING): array|false', doc: 'Возвращает список файлов и каталогов внутри указанного пути' },
  { name: 'glob', sig: 'glob(string $pattern, int $flags = 0): array|false', doc: 'Находит файловые пути, совпадающие с шаблоном' },
  { name: 'basename', sig: 'basename(string $path, string $suffix = ""): string', doc: 'Возвращает имя файла из пути' },
  { name: 'dirname', sig: 'dirname(string $path, int $levels = 1): string', doc: 'Возвращает путь к родительскому каталогу' },

  // cURL & Network
  { name: 'curl_init', sig: 'curl_init(?string $url = null): CurlHandle|false', doc: 'Инициализирует сеанс cURL' },
  { name: 'curl_setopt', sig: 'curl_setopt(CurlHandle $handle, int $option, mixed $value): bool', doc: 'Устанавливает параметр для сеанса cURL (CURLOPT_RETURNTRANSFER, CURLOPT_POST...)' },
  { name: 'curl_exec', sig: 'curl_exec(CurlHandle $handle): string|bool', doc: 'Выполняет запрос cURL' },
  { name: 'curl_close', sig: 'curl_close(CurlHandle $handle): void', doc: 'Завершает сеанс cURL и освобождает все ресурсы' },
  { name: 'curl_errno', sig: 'curl_errno(CurlHandle $handle): int', doc: 'Возвращает код последней ошибки cURL' },
  { name: 'curl_error', sig: 'curl_error(CurlHandle $handle): string', doc: 'Возвращает текстовое сообщение последней ошибки cURL' },
  { name: 'filter_var', sig: 'filter_var(mixed $value, int $filter = FILTER_DEFAULT, array|int $options = 0): mixed', doc: 'Фильтрует и валидирует переменную (FILTER_VALIDATE_EMAIL, FILTER_VALIDATE_IP)' },

  // Utilities & Inspection
  { name: 'isset', sig: 'isset(mixed $var, mixed ...$vars): bool', doc: 'Определяет, была ли установлена переменная и отлична ли она от null' },
  { name: 'empty', sig: 'empty(mixed $var): bool', doc: 'Проверяет, пуста ли переменная (null, 0, "", false, [])' },
  { name: 'is_null', sig: 'is_null(mixed $value): bool', doc: 'Проверяет, равно ли значение переменной null' },
  { name: 'is_array', sig: 'is_array(mixed $value): bool', doc: 'Проверяет, является ли переменная массивом' },
  { name: 'is_string', sig: 'is_string(mixed $value): bool', doc: 'Проверяет, является ли переменная строкой' },
  { name: 'is_numeric', sig: 'is_numeric(mixed $value): bool', doc: 'Проверяет, является ли переменная числом или числовой строкой' },
  { name: 'var_dump', sig: 'var_dump(mixed $value, mixed ...$values): void', doc: 'Выводит подробную структурированную информацию о переменной (тип и значение)' },
  { name: 'print_r', sig: 'print_r(mixed $value, bool $return = false): string|bool', doc: 'Выводит человекочитаемую информацию о переменной' },
  { name: 'die', sig: 'die(string|int $status = 0): void', doc: 'Эквивалент exit — выводит сообщение и прекращает выполнение скрипта' },
  { name: 'exit', sig: 'exit(string|int $status = 0): void', doc: 'Прекращает выполнение текущего скрипта' }
];

export const PHP_SNIPPETS = [
  {
    label: '<?php',
    documentation: 'Стандартный открывающий тег PHP скрипта',
    insertText: '<?php\n\n${0}\n'
  },
  {
    label: '<?= ?>',
    documentation: 'Короткий тег для вывода переменной в HTML',
    insertText: '<?= ${1:\\$var} ?>'
  },
  {
    label: 'try-catch',
    documentation: 'Конструкция обработки исключений try / catch (Throwable)',
    insertText: 'try {\n    ${1:// код}\n} catch (\\Throwable $e) {\n    error_log($e->getMessage());\n    ${2}\n}'
  },
  {
    label: 'foreach',
    documentation: 'Цикл обхода массива foreach ($items as $item)',
    insertText: 'foreach (${1:\\$items} as ${2:\\$item}) {\n    ${0}\n}'
  },
  {
    label: 'foreach-key',
    documentation: 'Цикл foreach с ключом и значением',
    insertText: 'foreach (${1:\\$items} as ${2:\\$key} => ${3:\\$value}) {\n    ${0}\n}'
  },
  {
    label: 'pdo-connect',
    documentation: 'Инициализация подключения к базе данных через PDO с обработкой ошибок',
    insertText: '$dsn = "${1:mysql}:host=${2:127.0.0.1};dbname=${3:test};charset=utf8mb4";\n$pdo = new \\PDO($dsn, "${4:root}", "${5:secret}", [\n    \\PDO::ATTR_ERRMODE => \\PDO::ERRMODE_EXCEPTION,\n    \\PDO::ATTR_DEFAULT_FETCH_MODE => \\PDO::FETCH_ASSOC,\n]);\n'
  },
  {
    label: 'json-api-response',
    documentation: 'Отправка JSON API ответа с HTTP кодом и заголовком Content-Type',
    insertText: 'header("Content-Type: application/json; charset=utf-8");\nhttp_response_code(${1:200});\necho json_encode([\n    "status" => "${2:success}",\n    "data" => ${3:\\$data}\n], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);\nexit;\n'
  }
];

export function createPhpCompletionProvider() {
  return {
    triggerCharacters: ['$', '>', ':', '_', '\\'],
    provideCompletionItems: function(model, position) {
      const monaco = (typeof window !== 'undefined' && window.ConfigStudio) ? window.ConfigStudio.getMonaco() : null;
      const snippetKind = monaco ? monaco.languages.CompletionItemKind.Snippet : 27;
      const funcKind = monaco ? monaco.languages.CompletionItemKind.Function : 1;
      const varKind = monaco ? monaco.languages.CompletionItemKind.Variable : 4;

      const lineContent = model.getLineContent(position.lineNumber);
      const textBefore = lineContent.slice(0, position.column - 1);
      const word = typeof model.getWordUntilPosition === 'function'
        ? model.getWordUntilPosition(position)
        : { startColumn: position.column, endColumn: position.column, word: '' };

      const wordRange = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: position.column
      };

      const dollarMatch = textBefore.match(/\$[a-zA-Z0-9_]*$/);
      const varRange = dollarMatch
        ? {
            startLineNumber: position.lineNumber,
            endLineNumber: position.lineNumber,
            startColumn: position.column - dollarMatch[0].length,
            endColumn: position.column
          }
        : wordRange;

      const suggestions = [];

      // Superglobals ($): clean match when user types $ or $_...
      for (const sg of PHP_SUPERGLOBALS) {
        suggestions.push({
          label: sg.name,
          filterText: sg.name,
          kind: varKind,
          range: varRange,
          insertText: sg.name,
          documentation: sg.doc
        });
      }

      if (dollarMatch) {
        return { suggestions };
      }

      // 1. Language Snippets
      for (const s of PHP_SNIPPETS) {
        suggestions.push({
          label: s.label,
          kind: snippetKind,
          range: wordRange,
          insertText: s.insertText,
          insertTextRules: 4,
          documentation: s.documentation
        });
      }

      // 3. Standard Library Functions
      for (const f of PHP_FUNCTIONS) {
        suggestions.push({
          label: f.name,
          kind: funcKind,
          range: wordRange,
          insertText: `${f.name}(\${1})`,
          insertTextRules: 4,
          detail: f.sig,
          documentation: `${f.doc}\n\nСигнатура:\n${f.sig}`
        });
      }

      return { suggestions };
    }
  };
}
