# MinecraftUsernameFinder (MUF)

Генератор Minecraft Java Edition ников и проверка наличия публичного профиля. Не требует входа в Minecraft и не собирает пароли или токены.

## Структура

```text
MinecraftUsernameFinder/
├── index.html
├── functions/
│   └── api/
│       └── check.js
└── README.md
```

## Развёртывание на Cloudflare Pages

1. Создай Git-репозиторий и загрузи в него содержимое этой папки.
2. В Cloudflare открой **Workers & Pages → Create → Pages → Connect to Git**.
3. Выбери репозиторий.
4. Для статического проекта оставь **Build command** пустой.
5. Укажи `/` как **Build output directory**.
6. Нажми **Save and Deploy**.

Cloudflare Pages автоматически обнаружит папку `functions/`. Отдельный Cloudflare Worker создавать не нужно. После публикации API будет доступно по адресу `/api/check?name=Example`.

## Как работает проверка

Pages Function обращается к публичному Mojang API:
- HTTP 200 с найденным профилем → `taken` (публичный профиль существует).
- HTTP 404 или 204 → `potential` (публичный профиль не найден).
- Другой ответ или ошибка сети → `uncertain` (проверить надёжно не удалось).

**Важно:** `potential` не гарантирует, что имя можно зарегистрировать или установить прямо сейчас. Имя может быть зарезервировано, ограничено или недоступно по другим причинам. Окончательную доступность подтверждает только официальный процесс смены имени Minecraft.

## Локальный запуск

Для просмотра интерфейса можно открыть `index.html`. Чтобы работала серверная проверка `/api/check`, запусти проект в среде Cloudflare Pages, например:

```bash
npx wrangler pages dev .
```

Понадобятся Node.js и Wrangler.
