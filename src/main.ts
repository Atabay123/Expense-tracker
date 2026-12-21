function getElement<T extends HTMLElement>(id: string, type: new () => T): T {
  const element = document.getElementById(id);
  if (!(element instanceof type)) {
    throw new Error(`Element #${id} is missing or is not a type ${type.name}`);
  }

  return element;
}

const form = getElement("expense-form", HTMLFormElement);
const titleInput = getElement("title-input", HTMLInputElement);
const amountInput = getElement("amount-input", HTMLInputElement);
const categoryInput = getElement("category-input", HTMLSelectElement);
const dateInput = getElement("date-input", HTMLInputElement);
const totalDisplay = getElement("total-display", HTMLSpanElement);
const expenseList = getElement("expense-list", HTMLUListElement);

type Category = "education" | "food" | "game";

interface Expense {
  title: string;
  amount: number;
  category: Category;
  date: string;
  readonly id: string;
}

const STORAGE_KEY = "personal_expenses";

function saveExpenses(expenses: Expense[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function loadExpenses(): Expense[] {
  const savedData = localStorage.getItem(STORAGE_KEY);
  if (!savedData) {
    return [];
  }

  return JSON.parse(savedData) as Expense[];
}

let allExpenses: Expense[] = loadExpenses();

function calculateTotalExpenses(expenses: Expense[]): number {
  let totalExpenses: number = 0;
  for (let i = 0; i < expenses.length; i++) {
    totalExpenses += expenses[i].amount;
  }

  return totalExpenses;
}

function calculateCategoryExpenses(
  expenses: Expense[],
  category: string,
): number {
  let totalExpenses: number = 0;

  for (const expense of expenses) {
    if (expense.category === category) {
      totalExpenses += expense.amount;
    }
  }

  return totalExpenses;
}

function findMostExpensiveExpense(expenses: Expense[]): Expense | undefined {
  if (expenses.length === 0) {
    return undefined;
  }

  let mostExpensiveExpense: Expense = expenses[0];
  for (const expense of expenses) {
    if (expense.amount > mostExpensiveExpense.amount) {
      mostExpensiveExpense = expense;
    }
  }

  return mostExpensiveExpense;
}

function addExpense(expenses: Expense[], newExpense: Expense): void {
  expenses.push(newExpense);
}

function deleteExpense(expenses: Expense[], targetId: string): Expense[] {
  return expenses.filter((expense) => expense.id !== targetId);
}

function calculateAverageExpense(expenses: Expense[]): number {
  if (expenses.length === 0) {
    return 0;
  }

  let sum: number = 0;
  for (const expense of expenses) {
    sum += expense.amount;
  }

  return sum / expenses.length;
}

function filterExpensesByAmount(
  expenses: Expense[],
  minAmount: number,
  maxAmount: number,
): Expense[] {
  if (minAmount > maxAmount) {
    throw new Error("Minimum amount cannot exceed maximum amount!");
  } else {
    return expenses.filter(
      ({ amount }) => amount >= minAmount && amount <= maxAmount,
    );
  }
}

const filteredExpensesByAmount = filterExpensesByAmount(allExpenses, 5, 7);

function findExpensesByCategory(
  expenses: Expense[],
  targetCategory: string,
): Expense[] {
  return expenses.filter(({ category }) => category === targetCategory);
}

const filteredExpensesByCategory = findExpensesByCategory(allExpenses, "food");

type Order = "ascending" | "descending";

function sortExpensesByAmount(expenses: Expense[], order: Order): Expense[] {
  return [...expenses].sort((a, b) => {
    return order === "ascending" ? a.amount - b.amount : b.amount - a.amount;
  });
}

const sortedExpensesByAmount = sortExpensesByAmount(allExpenses, "ascending");

function filterExpensesByDate(
  expenses: Expense[],
  targetDate: string,
): Expense[] {
  return expenses.filter(({ date }) => {
    return date === targetDate;
  });
}

const filteredExpensesByDate = filterExpensesByDate(allExpenses, "2026-12-21");

function filterAndSortExpensesByDate(
  expenses: Expense[],
  dateStart: string,
  dateEnd: string,
): Expense[] {
  return expenses
    .filter((expense) => expense.date >= dateStart && expense.date <= dateEnd)
    .sort((a, b) => a.date.localeCompare(b.date));
}

const filteredAndSortedExpensesByDate = filterAndSortExpensesByDate(
  allExpenses,
  "2026-12-20",
  "2026-12-21",
);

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
    li.textContent = `${title} ${formattedDate} ${category} - ${amount.toFixed(2)}EUR`;
    li.classList.add("expense-items");

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-button");

    deleteButton.addEventListener("click", () => {
      allExpenses = deleteExpense(allExpenses, expense.id);
      renderUI();
      saveExpenses(allExpenses);
    });

    li.append(deleteButton);
    expenseList.appendChild(li);
  }
}

function displayTotalExpenses(): void {
  const totalExpenses = calculateTotalExpenses(allExpenses);

  totalDisplay.textContent = totalExpenses.toFixed(2);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  addExpense(allExpenses, {
    title: titleInput.value,
    amount: +amountInput.value,
    category: categoryInput.value as Category,
    date: dateInput.value,
    id: crypto.randomUUID(),
  });

  renderUI();
  form.reset();
  saveExpenses(allExpenses);
});

function renderUI(): void {
  displayAllExpenses(allExpenses);
  displayTotalExpenses();
}

renderUI();
