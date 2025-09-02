# 📝 Playwright + TypeScript: ToDoMVC Tests

Автотесты на **Playwright + TypeScript** для учебного проекта [ToDoMVC](https://demo.playwright.dev/todomvc/).  
Проект создан, чтобы показать практические навыки написания UI-тестов с использованием POM (Page Object Model).

---

## 🚀 Что покрыто тестами

- Добавление задач:
    - одна задача
    - несколько задач из массива
- Подсчёт количества задач (count)
- Отметка задачи выполненной (toggle)
- Массовая отметка всех задач (`toggle all / un-toggle all`)
- Удаление отдельной задачи
- Очистка завершённых задач (`Clear completed`)
- Фильтры:
    - All
    - Active
    - Completed
- Редактирование задачи
- Отмена редактирования (Escape)

---

## 🛠️ Стек
- [Playwright](https://playwright.dev/)
- TypeScript
- Page Object Model (POM)
- Node.js (v18+)

---

## 📂 Структура проекта
- pages/ # Page Object (TodoPage.ts)
- tests/ # Тесты (add-todo.spec.ts и др.)
- utils/ # Тестовые данные (test-data.ts)
- playwright.config.ts
- package.json
- tsconfig.json
- README.md

## ▶️ Запуск тестов 
### Установка зависимостей
```bash
npm install
npm run test
npm run test:chromium
npm run test:headed
npm run test:ui
npm run codegen
```

## 📊 Отчёты

После запуска тестов доступен HTML-репорт:
```bash
npx playwright show-report
```
![Playwright Report](docs/playwright-report-example.png)

### 🏆 Allure Report

Для генерации Allure-отчёта использован плагин [allure-playwright](https://github.com/allure-framework/allure-js):

```bash
# Генерация отчёта
npx allure-commandline generate ./allure-results --clean -o ./allure-report

# Открытие отчёта в браузере
npx allure-commandline open ./allure-report
```
![Allure Report](docs/allure-report-example.png)


