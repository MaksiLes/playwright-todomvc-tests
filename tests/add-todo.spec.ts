import {test, expect} from "@playwright/test";
import {testTodos} from "../utils/test-data";
import {TodoPage} from "../pages/TodoPage";


test.describe ("TodoMVC: добавление задач", () => {
    let todoPage: TodoPage;

    test.beforeEach(async ({page}) => {
        todoPage = new TodoPage(page);
        await todoPage.goto();
        for (const item of testTodos) {
            await todoPage.addTodo(item)
        }
    });

    test ("Добавление всех Todo из массива", async ({page}) => {
        await expect (todoPage.todoItems).toHaveCount(testTodos.length);
        await expect (page.getByTestId("todo-title").nth(0)).toHaveText("Купить хлеб")
        await expect (todoPage.todoTitle).toHaveText([
            "Купить хлеб", "Проверить почту", "Погулять с собакой", "Выполнить д/з"]);
    });

    test ("toggle и unToggle отдельной задачи" , async ({page}) => {
        await todoPage.toggleTodo(0);
        await expect (todoPage.todoItems.nth(0)).toHaveClass(/completed/);
        await todoPage.unToggleTodo(0);
        await expect(todoPage.todoItems.nth(0)).not.toHaveClass(/completed/);
    });

    test ("toggleAll и unToggleAll задач", async ({page}) => {
        await todoPage.checkToggleAll();
        for (let i =0; i < testTodos.length; i ++) {
            await expect (todoPage.todoItems.nth(i)).toHaveClass(/completed/)
        }
        await todoPage.uncheckToggleAll();
        for (let i =0; i < testTodos.length; i ++) {
            await expect (todoPage.todoItems.nth(i)).not.toHaveClass(/completed/)
        }
    });

    test ("Фильтры All, Active и Completed", async ({page}) => {
        await todoPage.chooseFilterAll();
        await expect (todoPage.filterAll).toHaveClass(/selected/);
        await todoPage.chooseFilterActive();
        await expect(todoPage.filterActive).toHaveClass(/selected/)
        await todoPage.chooseFilterCompleted();
        await expect (todoPage.filterCompleted).toHaveClass(/selected/)
        await expect (todoPage.filterActive).not.toHaveClass(/selected/);
    });

    test ("Удаление отдельной задачи", async ({page}) => {
        await todoPage.deleteTodo(0);
        await expect (todoPage.todoItems).toHaveCount(testTodos.length-1);
        await expect (page.getByText("Купить хлеб")).toBeHidden();
    });

    test ("Clear completed удаляет выполненные и прячет кнопку", async ({page}) => {
        await todoPage.toggleTodo(0);
        await expect (todoPage.clearCompleted).toBeVisible();
        await expect (todoPage.clearCompleted).toHaveText("Clear completed");
        await todoPage.clearClickCompleted();
        await expect (todoPage.clearCompleted).toBeHidden();
        await expect (todoPage.todoItems).toHaveCount(testTodos.length-1);
    });

    test ("Количество задач count", async ({page}) => {
        await expect (todoPage.todoCount).toContainText("4");
        await todoPage.toggleTodo(2);
        await expect (todoPage.todoCount).toContainText("3");
    });

    test ("Редактирование и отмена", async ({page}) => {
        await todoPage.startEdit(0);
        await expect (todoPage.todoItems.nth(0)).toHaveClass(/editing/)
        await todoPage.finishedEdit(0, "Полить цветочки");
        await expect (todoPage.todoItems.nth(0)).toHaveText("Полить цветочки");
        await todoPage.startEdit(2);
        await expect (todoPage.todoItems.nth(2)).toHaveClass(/editing/)
        await todoPage.cancelEdit(2, "Работать");
        await expect (todoPage.todoItems.nth(2)).toHaveText("Погулять с собакой")
    });
});
