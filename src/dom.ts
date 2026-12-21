function getElement<T extends HTMLElement>(id: string, type: new () => T): T {
  const element = document.getElementById(id);
  if (!(element instanceof type)) {
    throw new Error(`Element #${id} is missing or is not a type ${type.name}`);
  }
  return element;
}

export const form = getElement("expense-form", HTMLFormElement);
export const titleInput = getElement("title-input", HTMLInputElement);
export const amountInput = getElement("amount-input", HTMLInputElement);
export const categoryInput = getElement("category-input", HTMLSelectElement);
export const dateInput = getElement("date-input", HTMLInputElement);
export const totalDisplay = getElement("total-display", HTMLSpanElement);
export const expenseList = getElement("expense-list", HTMLUListElement);

export const findByDateButton = getElement(
  "findByDateButton",
  HTMLButtonElement,
);
export const filterByAmountButton = getElement(
  "filterByAmountButton",
  HTMLButtonElement,
);

export const filteredExpensesByDateList = getElement(
  "filteredExpensesByDateList",
  HTMLUListElement,
);

export const filteredExpensesByAmountList = getElement(
  "filteredExpensesByAmountList",
  HTMLUListElement,
);

export const dateOfExpenseForSearchInput = getElement(
  "dateOfExpenseForSearch",
  HTMLInputElement,
);

export const orderByAmountInput = getElement(
  "orderByAmount",
  HTMLSelectElement,
);
