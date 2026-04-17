# NovaTask — Realtime Task Manager с ИИ-ассистентом

Современная коллаборативная платформа для управления задачами с встроенным ИИ-помощником.

## ✨ Основные возможности

- **Realtime Kanban-доска** — изменения видны мгновенно всем участникам команды (Supabase Realtime)
- **Drag & Drop** между колонками с помощью `@dnd-kit`
- **ИИ-ассистент** — создавай задачи естественным языком («Создай 5 задач на запуск продукта на следующей неделе»)
- **Модальные окна** создания и (в будущем) редактирования задач
- **Авторизация и команды** — поддержка нескольких команд
- **Современный UI** на shadcn/ui + Tailwind + dark mode
- **Полная type-safety** на TypeScript

## 🛠 Технологический стек

- **Framework**: Next.js 16 (App Router, Server Components, Server Actions)
- **Стили**: Tailwind CSS + shadcn/ui
- **База данных & Realtime**: Supabase (Postgres + Realtime)
- **ИИ**: Vercel AI SDK + Google Gemini (gemini-2.5-flash)
- **Состояние**: TanStack Query + Zustand
- **Drag & Drop**: @dnd-kit
- **Формы**: React Hook Form + Zod
- **Анимации**: Framer Motion
- **Типизация**: TypeScript (strict)

## 🚀 Как запустить локально

1. **Клонируй репозиторий**

```bash
git clone https://github.com/твой-username/novatask.git
cd novatask
```

2. **Установи зависимости**

```bash
npm install
```

3. **Настрой переменные окружения**

Скопируй `.env.example`→`.env.local.` и заполни

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...

GOOGLE_GENERATIVE_AI_API_KEY=...
# OPENAI_API_KEY=...   # если хочешь использовать OpenAI
```

4. **Заупсти проект**

```bash
npm run dev
```

## Структура проекта

```text
app/
├── auth/           # Страница входа
├── dashboard/      # Главный дашборд
├── tasks/          # Realtime Kanban
├── ai/             # ИИ-ассистент
├── api/ai/         # API маршрут для ИИ
lib/
├── supabase/       # Клиенты Supabase
components/         # UI-компоненты
```

## Что уже реализовано

- Полноценная авторизация через Supabase
- Создание и управление командами
- Realtime Kanban с drag & drop
- ИИ-чат с инструментом автоматического создания задач
- Красивая модалка создания задач
- Server-First подход (Server Components + Server Actions)

## Планы на будущее

- Редактирование задач
- Назначение исполнителей
- Аналитический дашборд с графиками
- Голосовой ввод
- Фильтры и поиски

## Автор

_LoneMeses_ - Frontend Developer
Если проект тебе понравился ставь звезду ⭐
