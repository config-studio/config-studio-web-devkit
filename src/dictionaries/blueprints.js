/**
 * Web Blueprints Catalog
 * Pre-designed production-ready templates for HTML5, CSS/Tailwind and PHP.
 */

export const WEB_BLUEPRINTS = [
  {
    id: 'tailwind-landing',
    name: 'Tailwind Landing Page',
    category: 'HTML / Landing',
    description: 'Современный отзывчивый лендинг: Hero-секция, сетка преимуществ, призыв к действию (CTA), адаптивный навбар и футер на Tailwind CSS.',
    filename: 'index.html',
    badge: 'Tailwind CDN',
    icon: 'layout',
    content: `<!DOCTYPE html>
<html lang="ru" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Мой Продукт — Современный Лендинг</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">

  <!-- Навигация -->
  <header class="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800">
    <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div class="flex items-center space-x-3">
        <span class="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-cyan-500/20">⚡</span>
        <span class="font-bold text-lg tracking-tight">NovaLaunch</span>
      </div>
      <nav class="hidden md:flex items-center space-x-8 text-sm text-slate-300 font-medium">
        <a href="#features" class="hover:text-cyan-400 transition">Возможности</a>
        <a href="#metrics" class="hover:text-cyan-400 transition">Показатели</a>
        <a href="#pricing" class="hover:text-cyan-400 transition">Тарифы</a>
      </nav>
      <div class="flex items-center space-x-4">
        <a href="#cta" class="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition shadow-lg shadow-cyan-500/25">Начать бесплатно</a>
      </div>
    </div>
  </header>

  <!-- Hero Section -->
  <main class="flex-1">
    <section class="relative pt-24 pb-20 px-6 overflow-hidden">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(14,165,233,0.15),rgba(255,255,255,0))]"></div>
      <div class="max-w-4xl mx-auto text-center relative z-10">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-8">
          <span>✨ Релиз v2.0 доступен</span>
        </div>
        <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
          Разрабатывайте веб-приложения со скоростью мысли
        </h1>
        <p class="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Живой рендеринг изменений на каждый ввод, симуляция браузера Chrome, автодополнение и шаблоны в одном легковесном окружении.
        </p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button class="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition shadow-xl shadow-cyan-500/20">
            Попробовать сейчас
          </button>
          <button class="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 font-semibold transition text-slate-300">
            Документация →
          </button>
        </div>
      </div>
    </section>

    <!-- Сетка преимуществ -->
    <section id="features" class="py-20 px-6 border-t border-slate-800/80 bg-slate-900/40">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <h2 class="text-2xl sm:text-3xl font-bold tracking-tight mb-3">Всё необходимое под рукой</h2>
          <p class="text-slate-400 text-sm max-w-md mx-auto">Каждая деталь оптимизирована для быстрого прототипирования.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="p-8 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition">
            <div class="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center text-xl mb-6">⚡</div>
            <h3 class="text-lg font-bold mb-2">Real-Time Рендеринг</h3>
            <p class="text-slate-400 text-sm leading-relaxed">Мгновенное обновление предпросмотра при нажатии любой клавиши без перезагрузки вкладки.</p>
          </div>
          <div class="p-8 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition">
            <div class="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center text-xl mb-6">🐘</div>
            <h3 class="text-lg font-bold mb-2">PHP Сервер в 1 клик</h3>
            <p class="text-slate-400 text-sm leading-relaxed">Встроенный веб-сервер с поддержкой динамических скриптов и выводом логов.</p>
          </div>
          <div class="p-8 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition">
            <div class="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xl mb-6">🛡️</div>
            <h3 class="text-lg font-bold mb-2">DOM Linter & Autoclose</h3>
            <p class="text-slate-400 text-sm leading-relaxed">Автоматическое закрытие тегов и подсветка нарушений в структуре документа.</p>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- Подвал -->
  <footer class="py-10 px-6 border-t border-slate-800 bg-slate-950 text-center text-xs text-slate-500">
    <p>© 2026 NovaLaunch. Создано с помощью Config Studio Web DevKit.</p>
  </footer>
</body>
</html>`
  },
  {
    id: 'auth-screen',
    name: 'Auth Screen (Вход и Регистрация)',
    category: 'Forms & Auth',
    description: 'Готовая форма авторизации с переключением логин/пароль, чекбоксом "Запомнить меня", валидацией и стильным темным оформлением.',
    filename: 'login.html',
    badge: 'Interactive Form',
    icon: 'lock',
    content: `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Вход в аккаунт</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex items-center justify-center p-6">
  <div class="w-full max-w-md p-8 bg-slate-900/90 rounded-2xl border border-slate-800 shadow-2xl backdrop-blur-xl">
    <div class="text-center mb-8">
      <div class="inline-flex w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 items-center justify-center text-2xl mb-3">
        🔐
      </div>
      <h1 class="text-2xl font-bold text-white tracking-tight">Добро пожаловать</h1>
      <p class="text-sm text-slate-400 mt-1">Введите учетные данные для доступа к панели</p>
    </div>

    <form action="/login" method="POST" class="space-y-4" onsubmit="event.preventDefault(); alert('Авторизация выполнена!');">
      <div>
        <label for="email" class="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Электронная почта</label>
        <input type="email" id="email" name="email" required placeholder="admin@domain.com"
          class="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm text-white placeholder-slate-600 transition outline-none" />
      </div>

      <div>
        <div class="flex items-center justify-between mb-1.5">
          <label for="password" class="block text-xs font-semibold text-slate-300 uppercase tracking-wider">Пароль</label>
          <a href="#" class="text-xs text-cyan-400 hover:text-cyan-300 transition">Забыли пароль?</a>
        </div>
        <input type="password" id="password" name="password" required placeholder="••••••••"
          class="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm text-white placeholder-slate-600 transition outline-none" />
      </div>

      <div class="flex items-center">
        <input type="checkbox" id="remember" name="remember" class="w-4 h-4 rounded bg-slate-950 border-slate-800 text-cyan-500 focus:ring-cyan-500" />
        <label for="remember" class="ml-2.5 text-xs text-slate-400 cursor-pointer">Запомнить меня на этом устройстве</label>
      </div>

      <button type="submit" class="w-full py-3 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition shadow-lg shadow-cyan-500/25 mt-2">
        Войти в систему
      </button>
    </form>

    <div class="mt-6 pt-6 border-t border-slate-800 text-center text-xs text-slate-400">
      Нет аккаунта? <a href="#" class="text-cyan-400 hover:underline font-semibold">Зарегистрироваться</a>
    </div>
  </div>
</body>
</html>`
  },
  {
    id: 'dashboard-layout',
    name: 'Admin Dashboard Layout',
    category: 'Application / UI',
    description: 'Макет панели управления: боковая панель с меню, верхняя строка со строкой поиска и аватаром, карточки со статистикой и таблица последних событий.',
    filename: 'dashboard.html',
    badge: 'Admin Template',
    icon: 'grid',
    content: `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Панель управления — Dashboard</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex">

  <!-- Боковое меню (Sidebar) -->
  <aside class="w-64 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0">
    <div class="h-16 flex items-center px-6 border-b border-slate-800 gap-3">
      <span class="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">📊</span>
      <span class="font-bold text-base tracking-tight">StudioAdmin</span>
    </div>
    <nav class="flex-1 p-4 space-y-1.5 text-sm">
      <a href="#" class="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 font-semibold">
        <span>📈</span> Сводка
      </a>
      <a href="#" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition">
        <span>👥</span> Пользователи
      </a>
      <a href="#" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition">
        <span>⚙️</span> Сервисы
      </a>
      <a href="#" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition">
        <span>📋</span> Журнал событий
      </a>
    </nav>
    <div class="p-4 border-t border-slate-800 text-xs text-slate-500">
      Node v20 • PHP 8.2 • Live Mode
    </div>
  </aside>

  <!-- Основная область (Main Area) -->
  <div class="flex-1 flex flex-col min-w-0 overflow-y-auto">
    <!-- Верхний бар -->
    <header class="h-16 bg-slate-900/60 backdrop-blur-md border-b border-slate-800 px-8 flex items-center justify-between sticky top-0 z-20">
      <div class="text-sm font-semibold text-slate-200">Обзор метрик системы</div>
      <div class="flex items-center gap-3">
        <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
        <span class="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">All Systems Operational</span>
      </div>
    </header>

    <!-- Виджеты метрик -->
    <main class="p-8 space-y-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <div class="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">Активные пользователи</div>
          <div class="text-3xl font-extrabold text-white">1,482</div>
          <div class="text-xs text-emerald-400 mt-2 font-medium">↑ +14.2% за неделю</div>
        </div>
        <div class="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <div class="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">Запросов к API</div>
          <div class="text-3xl font-extrabold text-white">284.5k</div>
          <div class="text-xs text-emerald-400 mt-2 font-medium">99.98% успешных</div>
        </div>
        <div class="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <div class="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">Нагрузка CPU</div>
          <div class="text-3xl font-extrabold text-white">18.4%</div>
          <div class="text-xs text-slate-400 mt-2 font-medium">ОЗУ: 2.1 GB / 8 GB</div>
        </div>
      </div>

      <!-- Таблица данных -->
      <div class="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
        <div class="px-6 py-4 border-b border-slate-800 font-bold text-sm text-slate-200">
          Последние транзакции и события
        </div>
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-950/50 text-slate-400 uppercase tracking-wider font-semibold">
            <tr>
              <th class="px-6 py-3">ID</th>
              <th class="px-6 py-3">Пользователь</th>
              <th class="px-6 py-3">Статус</th>
              <th class="px-6 py-3">Время</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800 text-slate-300">
            <tr>
              <td class="px-6 py-3.5 font-mono text-cyan-400">#TRX-9482</td>
              <td class="px-6 py-3.5 font-medium text-white">alex.developer@test.io</td>
              <td class="px-6 py-3.5"><span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold">Завершено</span></td>
              <td class="px-6 py-3.5 text-slate-500">2 мин назад</td>
            </tr>
            <tr>
              <td class="px-6 py-3.5 font-mono text-cyan-400">#TRX-9481</td>
              <td class="px-6 py-3.5 font-medium text-white">maria.qa@company.org</td>
              <td class="px-6 py-3.5"><span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold">Завершено</span></td>
              <td class="px-6 py-3.5 text-slate-500">8 мин назад</td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  </div>
</body>
</html>`
  },
  {
    id: 'php-rest-api',
    name: 'PHP REST API Endpoint',
    category: 'PHP / Backend',
    description: 'Чистый PHP REST API обработчик: CORS заголовки, маршрутизация GET/POST/PUT/DELETE, разбор JSON payload и стандартизированный ответ.',
    filename: 'api.php',
    badge: 'PHP 8.x Backend',
    icon: 'server',
    content: `<?php
/**
 * Config Studio Web DevKit — REST API Endpoint
 * Handles GET, POST, PUT, DELETE with JSON payloads and error handling.
 */

declare(strict_types=1);

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

// Ответ на Preflight OPTIONS запрос
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function sendResponse(int $statusCode, array $payload): void {
    http_response_code($statusCode);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$uri = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);

try {
    switch ($method) {
        case 'GET':
            $items = [
                ['id' => 1, 'title' => 'Web DevKit v1.5.0', 'status' => 'active'],
                ['id' => 2, 'title' => 'DOM Linter & Autoclose', 'status' => 'ready'],
                ['id' => 3, 'title' => 'HTML5 & PHP Dictionaries', 'status' => 'completed'],
            ];
            sendResponse(200, [
                'status' => 'success',
                'count' => count($items),
                'timestamp' => date('Y-m-d H:i:s'),
                'data' => $items,
            ]);
            break;

        case 'POST':
            $rawInput = file_get_contents('php://input');
            $data = json_decode($rawInput, true);

            if (!is_array($data)) {
                sendResponse(400, [
                    'status' => 'error',
                    'message' => 'Невалидный JSON в теле запроса'
                ]);
            }

            sendResponse(201, [
                'status' => 'created',
                'message' => 'Элемент успешно создан',
                'received' => $data,
            ]);
            break;

        default:
            sendResponse(405, [
                'status' => 'error',
                'message' => "Метод {$method} не поддерживается"
            ]);
    }
} catch (\\Throwable $e) {
    sendResponse(500, [
        'status' => 'error',
        'message' => 'Внутренняя ошибка сервера: ' . $e->getMessage()
    ]);
}
`
  },
  {
    id: 'html5-semantic-article',
    name: 'HTML5 Semantic Article',
    category: 'HTML / Content',
    description: 'Семантическая статья блога: W3C разметка <article>, <header>, <time>, <figure>, цитаты и блок автора для идеального SEO и доступности.',
    filename: 'article.html',
    badge: 'Semantic HTML5',
    icon: 'file-text',
    content: `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Архитектура современных расширений — Статья</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-950 text-slate-200 min-h-screen py-12 px-6 font-sans">
  <article class="max-w-3xl mx-auto bg-slate-900/60 p-8 sm:p-12 rounded-3xl border border-slate-800 shadow-2xl">
    <header class="mb-10 pb-8 border-b border-slate-800">
      <div class="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-4">
        <span>🚀 Разработка</span> • <span>5 мин чтения</span>
      </div>
      <h1 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4 leading-tight">
        Принципы построения расширяемых плагинов в экосистеме Config Studio
      </h1>
      <div class="flex items-center gap-3 text-sm text-slate-400">
        <div class="w-10 h-10 rounded-full bg-cyan-500/20 text-cyan-400 font-bold flex items-center justify-center">
          ED
        </div>
        <div>
          <div class="text-slate-200 font-medium">Команда разработки</div>
          <time datetime="2026-11-29" class="text-xs text-slate-500">29 ноября 2026</time>
        </div>
      </div>
    </header>

    <div class="space-y-6 text-slate-300 leading-relaxed text-base">
      <p>
        Создание модульных расширений требует соблюдения строгих инвариантов: минимального воздействия на производительность ядра (Zero-Lag Keystrokes) и полной изоляции стилей.
      </p>

      <blockquote class="p-4 border-l-4 border-cyan-500 bg-slate-950/60 rounded-r-xl italic text-slate-300 my-6">
        «Интерфейс должен быть настолько отзывчивым, чтобы пользователь чувствовал мгновенную обратную связь на каждый введенный символ.»
      </blockquote>

      <h2 class="text-2xl font-bold text-white tracking-tight pt-4">Ключевые преимущества v1.5.0</h2>
      <ul class="list-disc list-inside space-y-2 text-slate-300">
        <li>Словари из более чем 110 HTML5-тегов и функций PHP;</li>
        <li>Автоматическое закрытие не-void элементов;</li>
        <li>Клиентский DOM-линтер со статусом Warning в редакторе Monaco;</li>
        <li>Встроенная библиотека готовых шаблонов (Blueprints).</li>
      </ul>
    </div>
  </article>
</body>
</html>`
  }
];
