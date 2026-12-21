import "./style.css";
import type { Category, Expense, Order } from "./types";
import { loadExpenses, saveExpenses } from "./storage";
import {
  addExpense,
  calculateTotalExpenses,
  deleteExpense,
  findExpenseByDate,
  sortExpensesByAmount,
} from "./expenses";
import {
  amountInput,
  categoryInput,
  dateInput,
  expenseList,
  form,
  titleInput,
  totalDisplay,
  filteredExpensesByDateList,
  filteredExpensesByAmountList,
  findByDateButton,
  filterByAmountButton,
  dateOfExpenseForSearchInput,
  orderByAmountInput,
} from "./dom";

let allExpenses: Expense[] = loadExpenses();
let isSorted = false;

//displays all the expenses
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

//displays the total expense
function displayTotalExpenses(): void {
  const totalExpenses = calculateTotalExpenses(allExpenses);
  totalDisplay.textContent = totalExpenses.toFixed(2);
}

//renders ui
function renderUI(): void {
  displayAllExpenses(allExpenses);
  displayTotalExpenses();

  if (dateOfExpenseForSearchInput.value) {
    const foundExpensesByDate = findExpenseByDate(
      allExpenses,
      dateOfExpenseForSearchInput.value,
    );
    displayFilteredExpensesByDate(foundExpensesByDate);
  }

  if (isSorted) {
    const foundExpensesByDate = sortExpensesByAmount(
      allExpenses,
      orderByAmountInput.value as Order,
    );
    displayFilteredExpensesByAmount(foundExpensesByDate);
  }
}

//adding new expenses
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

findByDateButton.addEventListener("click", () => {
  const userDateOfSearchingExpense = dateOfExpenseForSearchInput.value;
  if (dateOfExpenseForSearchInput.value === "") {
    const li = document.createElement("li");
    li.textContent = "Enter the date!";
    li.classList.add("expense-items");

    filteredExpensesByDateList.replaceChildren(li);
    return;
  }
  const foundExpensesByDate = findExpenseByDate(
    allExpenses,
    userDateOfSearchingExpense,
  );

  displayFilteredExpensesByDate(foundExpensesByDate);
});

function displayFilteredExpensesByDate(expenses: Expense[]): void {
  renderHtmlElement(expenses, filteredExpensesByDateList);
}

filterByAmountButton.addEventListener("click", () => {
  const userOrderChoice: Order = orderByAmountInput.value as Order;
  const foundExpensesByAmount = sortExpensesByAmount(
    allExpenses,
    userOrderChoice,
  );

  displayFilteredExpensesByAmount(foundExpensesByAmount);
  isSorted = true;
});

function displayFilteredExpensesByAmount(expenses: Expense[]): void {
  renderHtmlElement(expenses, filteredExpensesByAmountList);
}

function renderHtmlElement(
  expenses: Expense[],
  element: HTMLUListElement,
): void {
  element.innerHTML = "";
  if (expenses.length === 0) {
    element.innerHTML = "<li>No expenses to display</li>";
    return;
  }

  for (const expense of expenses) {
    const formattedDate = expense.date.split("-").reverse().join(".");
    const { title, amount, category } = expense;

    const li = document.createElement("li");
    li.textContent = `${title} ${formattedDate} ${category} - €${amount.toFixed(2)}`;
    li.classList.add("expense-items");

    element.appendChild(li);
  }
}
renderUI();
