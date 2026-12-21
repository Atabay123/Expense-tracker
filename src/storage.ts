import type { Expense } from "./types";

const STORAGE_KEY = "personal_expenses";

export function saveExpenses(expenses: Expense[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

export function loadExpenses(): Expense[] {
  const savedData = localStorage.getItem(STORAGE_KEY);
  if (!savedData) {
    return [];
  }

  try {
    return JSON.parse(savedData) as Expense[];
  } catch {
    return [];
  }
}
