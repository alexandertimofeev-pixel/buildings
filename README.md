# Недвижимость - Мини-приложение с переключением валют

Мини-приложение для отображения списка объектов недвижимости с возможностью переключения валюты (THB, USD, EUR, RUB).

## Технологии

- **Next.js 16** - React фреймворк с App Router
- **TypeScript** - строгая типизация
- **Tailwind CSS** - стилизация
- **Shadcn UI** - UI компоненты
- **React 18** - библиотека для создания интерфейсов

## Требования

- Node.js 18.17 или выше
- npm, yarn или pnpm

## Установка

1. Клонируйте репозиторий или перейдите в директорию проекта:
```bash
cd buildings
```

2. Установите зависимости:
```bash
npm install
```

## Запуск проекта

### Режим разработки

Запустите сервер разработки:

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

### Сборка для продакшена

Создайте оптимизированную сборку:

```bash
npm run build
```

Запустите продакшен сервер:

```bash
npm start
```

### Линтинг

Проверка кода на ошибки:

```bash
npm run lint
```

## Функциональность

### Основные возможности

- **Список объектов недвижимости** - отображение 8 объектов с фото, названием, ценой и площадью
- **Переключение валют** - выбор между THB, USD, EUR, RUB
- **Сохранение выбора** - выбранная валюта сохраняется в cookies между сессиями
- **SSR без мерцания** - корректное отображение валюты при серверном рендеринге
- **Адаптивный дизайн** - корректное отображение на всех устройствах

### Валюты и курсы

- **THB** (Тайский бат) - базовая валюта, курс: 1
- **USD** (Доллар США) - курс: 0.0286
- **EUR** (Евро) - курс: 0.0263
- **RUB** (Российский рубль) - курс: 2.57

## Структура проекта

```
buildings/
├── app/
│   ├── actions/
│   │   └── currency.ts          # Server actions для работы с валютами
│   ├── components/
│   │   ├── ui/
│   │   │   └── select.tsx       # Компонент Select из Shadcn UI
│   │   ├── CurrencySelector.tsx # Переключатель валюты
│   │   ├── Header.tsx           # Шапка сайта
│   │   ├── PriceDisplay.tsx     # Компонент отображения цены
│   │   └── PropertyCard.tsx    # Карточка объекта недвижимости
│   ├── lib/
│   │   ├── currency.ts          # Утилиты для работы с валютами
│   │   └── data.ts              # Данные объектов недвижимости
│   ├── layout.tsx               # Корневой layout
│   ├── page.tsx                 # Главная страница
│   └── globals.css              # Глобальные стили
├── lib/
│   └── utils.ts                 # Утилиты (cn функция)
├── components.json              # Конфигурация Shadcn UI
├── next.config.mjs             # Конфигурация Next.js
├── tailwind.config.ts           # Конфигурация Tailwind CSS
├── tsconfig.json                # Конфигурация TypeScript
└── package.json                 # Зависимости проекта
```

## Особенности реализации

### Server Actions

Использование Server Actions для обновления cookies и ревалидации страницы:

```typescript
// app/actions/currency.ts
export async function setCurrency(currency: Currency) {
  const cookieStore = await cookies();
  cookieStore.set(CURRENCY_COOKIE_NAME, currency, {
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
  });
  revalidatePath("/");
}
```

### SSR без мерцания

Валюта читается из cookies на сервере, что обеспечивает корректное отображение при первой загрузке страницы без визуального мерцания.

### Форматирование цен

Использование `Intl.NumberFormat` для корректного форматирования чисел с учетом локали:

```typescript
const formattedNumber = new Intl.NumberFormat("ru-RU", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
}).format(Math.round(amount));
```

## Разработка

### Добавление новых компонентов Shadcn UI

```bash
npx shadcn@latest add [component-name]
```

### Добавление новых объектов недвижимости

Отредактируйте файл `app/lib/data.ts` и добавьте новые объекты в массив `properties`.
