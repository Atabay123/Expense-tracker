import type { Category, Expense, Order } from "./types";

export function calculateTotalExpenses(expenses: Expense[]): number {
  let totalExpenses = 0;
  for (const expense of expenses) {
    totalExpenses += expense.amount;
  }
  return totalExpenses;
}

export function calculateCategoryExpenses(
  expenses: Expense[],
  category: Category,
): number {
  let totalExpenses = 0;
  for (const expense of expenses) {
    if (expense.category === category) {
      totalExpenses += expense.amount;
    }
  }
  return totalExpenses;
}

export function findMostExpensiveExpense(
  expenses: Expense[],
): Expense | undefined {
  if (expenses.length === 0) return undefined;

  let mostExpensive = expenses[0];
  for (const expense of expenses) {
    if (expense.amount > mostExpensive.amount) {
      mostExpensive = expense;
    }
  }
  return mostExpensive;
}

export function addExpense(expenses: Expense[], newExpense: Expense): void {
  expenses.push(newExpense);
}

export function deleteExpense(expenses: Expense[], targetId: string): Expense[] {
  return expenses.filter((expense) => expense.id !== targetId);
}

export function calculateAverageExpense(expenses: Expense[]): number {
  if (expenses.length === 0) return 0;
  return calculateTotalExpenses(expenses) / expenses.length;
}

export function findExpensesByCategory(
  expenses: Expense[],
  targetCategory: Category,
): Expense[] {
  return expenses.filter(({ category }) => category === targetCategory);
}

export function sortExpensesByAmount(
  expenses: Expense[],
  order: Order,
): Expense[] {
  return [...expenses].sort((a, b) =>
    order === "ascending" ? a.amount - b.amount : b.amount - a.amount,
  );
}
