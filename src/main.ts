type Category = "education" | "food" | "game";

interface Expense {
  title: string;
  amount: number;
  category: Category;
  date: string;
  readonly id: string;
}

let allExpenses: Expense[] = [
  {
    title: "bought books",
    amount: 6,
    category: "education",
    date: new Date().toISOString().slice(0, 10),
    id: crypto.randomUUID(),
  },
  {
    title: "bought food",
    amount: 12,
    category: "food",
    date: new Date().toISOString().slice(0, 10),
    id: crypto.randomUUID(),
  },
];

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

addExpense(allExpenses, {
  title: "do smth",
  amount: 45,
  category: "game",
  date: new Date().toISOString().slice(0, 10),
  id: crypto.randomUUID(),
});

function deleteExpense(expenses: Expense[], targetId: string): Expense[] {
  return expenses.filter((expense) => expense.id !== targetId);
}

allExpenses = deleteExpense(allExpenses, "3");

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
  if (expenses.length === 0) {
    console.log("No expenses to display");
    return;
  }

  for (const expense of expenses) {
    const formattedDate = expense.date.split("-").reverse().join(".");
    const { title, amount, category, id } = expense;
    console.log(
      `Expense '${title}' of category '${category}' made at date: '${formattedDate}' with id: '${id}' has amount of: '${amount}'`,
    );
  }
}

displayAllExpenses(allExpenses);
