import "./style.css";
import type { Category, Expense } from "./types";
import { loadExpenses, saveExpenses } from "./storage";
import { addExpense, calculateTotalExpenses, deleteExpense } from "./expenses";
import {
  amountInput,
  categoryInput,
  dateInput,
  expenseList,
  form,
  titleInput,
  totalDisplay,
} from "./dom";

let allExpenses: Expense[] = loadExpenses();

function displayAllExpenses(expenses: Expense[]): void {
  expenseList.innerHTML = "";

  if (expenses.length === 0) {
    expenseList.innerHTML = "<li>No expenses to display</li>";
    return;
  }

  for (const expense of expenses) {
    const formattedDate = expense.date.split("-").reverse().join(".");
    const { title, amount, category } = expense;

    const li = document.createElement("li");
    li.textContent = `${title} ${formattedDate} ${category} - €${amount.toFixed(2)}`;
    li.classList.add("expense-items");

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-button");

    deleteButton.addEventListener("click", () => {
      allExpenses = deleteExpense(allExpenses, expense.id);
      saveExpenses(allExpenses);
      renderUI();
    });

    li.append(deleteButton);
    expenseList.appendChild(li);
  }
}

function displayTotalExpenses(): void {
  const totalExpenses = calculateTotalExpenses(allExpenses);
  totalDisplay.textContent = totalExpenses.toFixed(2);
}

function renderUI(): void {
  displayAllExpenses(allExpenses);
  displayTotalExpenses();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  addExpense(allExpenses, {
    title: titleInput.value.trim(),
    amount: +amountInput.value,
    category: categoryInput.value as Category,
    date: dateInput.value,
    id: crypto.randomUUID(),
  });

  saveExpenses(allExpenses);
  renderUI();
  form.reset();
});

renderUI();
