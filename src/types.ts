export type Category = "education" | "food" | "game";
export type Order = "ascending" | "descending";

export interface Expense {
  title: string;
  amount: number;
  category: Category;
  date: string;
  readonly id: string;
}
