# Pet Adoption

Фінальний проєкт курсу React (лабораторна робота №12, тема №9). SPA для пошуку тварин із притулку: каталог із пошуком, фільтрами й сортуванням, сторінка тварини, обране та заявки на усиновлення.

**Деплой:** https://ВАШ_НІК.github.io/pet-adoption/ _(замініть після публікації)_

## Предметна область

Користувач переглядає каталог тварин, шукає й фільтрує їх, зберігає улюблених в «Обране», подає заявку на усиновлення та керує своїми заявками. Можна додати нову тварину в каталог.

## Стек

React 19 · TypeScript · Vite · React Router (Declarative Mode) · TanStack Query v5 · Zustand · React Hook Form + Zod · SCSS + BEM · API: MockAPI.io

## Запуск

```bash
npm install
cp .env.example .env     # вкажіть адресу вашого MockAPI
npm run dev
npm run lint
npm run build
```

Потрібен Node.js 22.22 або новіший.

### Підготовка API (MockAPI.io)

1. Зареєструйтесь на mockapi.io і створіть проєкт.
2. Створіть ресурс `pets` з полями: `name`, `species`, `breed`, `size`, `gender`, `description`, `image_url`, `status`, `created_at` (String) і `age_months` (Number).
3. Створіть ресурс `applications` з полями: `pet_id`, `applicant_name`, `email`, `phone`, `housing`, `message`, `status`, `created_at` (String) і `has_experience` (Boolean).
4. Якщо MockAPI вже згенерував тестові записи, видаліть їх.
5. Скопіюйте базову адресу (вигляду `https://XXXX.mockapi.io/api/v1`) у `.env` як `VITE_API_URL`.
6. Заповніть каталог початковими даними: `npm run seed -- https://XXXX.mockapi.io/api/v1`

## Маршрути

| Маршрут | Призначення |
|---|---|
| `/pets?q=&species=&size=&sort=` | Каталог: пошук, фільтри, сортування, «Показати ще» |
| `/pets/:petId` | Деталі тварини |
| `/pets/:petId/adopt` | Форма заявки на усиновлення |
| `/favorites` | Обрані тварини |
| `/applications` | Мої заявки |
| `*` | 404 |

## Архітектура

Структура **feature-first**: код згруповано за функціональністю, а не за типом файлів.

```
src/
├── app/            точка входу: App, маршрути, layout, QueryClient, тема
├── shared/         те, що не залежить від предметної області
│   ├── api/        httpClient: уся HTTP-логіка (fetch, помилки)
│   ├── store/      Zustand: тема, режим перегляду, toast-повідомлення
│   ├── ui/         Button, Modal, Spinner, EmptyState, ErrorState, FormField, Toaster
│   └── hooks, lib  debounce, форматування
└── features/
    ├── pets/           каталог і деталі
    ├── applications/   заявки на усиновлення
    └── favorites/      обране
```

Усередині feature розділено відповідальність:

- `api/` : **Repository** і DTO. Єдине місце, яке знає про формат API. Тут `snake_case` з API (`age_months`, `image_url`) перетворюється на доменну модель (`ageMonths`, `imageUrl`).
- `queries/` та `hooks/` : TanStack Query (query options, mutations).
- `components/`, `pages/` : інтерфейс. Компоненти не викликають `fetch`.

**Напрямок залежностей:** `page → hook → repository → httpClient`. `shared` нічого не знає про features. Feature `pets` використовує кнопку обраного з `favorites`.

## Server state та client state

| Стан | Де | Чому |
|---|---|---|
| Тварини, деталі, заявки | **TanStack Query** | Дані сервера: кеш, loading/error, повторні спроби, інвалідація |
| Створення тварини, подання й скасування заявки | `useMutation` | Після успіху інвалідуються `['pets']` та `['applications']` |
| Обране, дані заявника (імʼя, email) | **Zustand + persist** | Client-owned: сервер про них не знає |
| Тема, режим «сітка/список» | **Zustand + persist** | Налаштування інтерфейсу |
| Пошук, фільтри, сортування | **URL** (query params) | Єдине джерело правди, переживає оновлення сторінки |
| Toast-повідомлення | Zustand (без persist) | Тимчасовий UI-стан |
| Поля форм | React Hook Form + Zod | Локальний стан форми |

## Реалізовані вимоги

- Дві пов'язані сутності на сервері: `pets` і `applications` (звʼязок через `pet_id`).
- Пагінація через `useInfiniteQuery` (кнопка «Показати ще»): MockAPI не повертає загальну кількість записів, тому наявність наступної сторінки визначається за довжиною відповіді.
- Дві форми з Zod-валідацією: заявка на усиновлення (предметна операція) і додавання тварини.
- Усі async-стани: loading, error, empty, success (toast); pending на кнопках; повтор невдалих операцій («Спробувати ще», «Повторити»).

### Додаткові пункти

1. **Optimistic update**: скасування заявки одразу прибирає її зі списку й повертає назад, якщо сервер відмовив (`useCancelApplication`).
2. **Prefetch**: при наведенні на картку тварини деталі підвантажуються наперед (`PetCard`).
3. **Темна тема з persistence**: перемикач у шапці, значення зберігається в Zustand.

Також у «Моїх заявках» використано залежні запити: назви тварин завантажуються за `petId` із щойно отриманих заявок.

## Деплой на GitHub Pages

1. У репозиторії: **Settings → Pages → Source: GitHub Actions**.
2. **Settings → Secrets and variables → Actions → Variables** : додайте змінну `VITE_API_URL` з адресою MockAPI.
3. Відправте код у гілку `main`. Workflow `.github/workflows/deploy.yml` збере проєкт і опублікує його.
4. Адреса сайту: `https://<ваш-нік>.github.io/<назва-репозиторію>/`.

Для коректної роботи маршрутів на Pages: `base` у Vite задається змінною `VITE_BASE` (її виставляє workflow), `BrowserRouter` отримує `basename` з `import.meta.env.BASE_URL`, а після збірки `dist/index.html` копіюється в `dist/404.html` (`scripts/copy-404.mjs`), щоб пряме відкриття `/pets/5` не давало 404.
