import { defineStore } from 'pinia'

const EXPENSE_KEY = 'expenses'

function load() {
  return JSON.parse(localStorage.getItem(EXPENSE_KEY) || '[]')
}

function save(data) {
  localStorage.setItem(EXPENSE_KEY, JSON.stringify(data))
}

export const useExpensesStore = defineStore('expenses', {
  state: () => ({
    expenses: load()
  }),
  actions: {
    addExpense(expense) {
      const trimrdExpense = {
        ...expense,
        title: expense.title?.trim() || '',
        note: expense.note?.trim() || ''
      }
      const lastExpense = this.expenses[this.expenses.length - 1]
      const newId = lastExpense ? lastExpense.id + 1 : 1
      const newExpense = {
        id: newId,
        ...trimrdExpense
      };
      this.expenses.push(newExpense)
      save(this.expenses)
    },
    updateExpense(id, expense) {
      const trimrdExpense = {
        ...expense,
        title: expense.title?.trim() || '',
        note: expense.note?.trim() || ''
      }
      const idx = this.expenses.findIndex(e => e.id === id)
      if (idx !== -1) {
        this.expenses[idx] = { ...this.expenses[idx], ...trimrdExpense }
        save(this.expenses)
      }
    },
    deleteExpense(id) {
      this.expenses = this.expenses.filter(e => e.id !== id)
      save(this.expenses)
    },
    setExpenses(expenses) {
      this.expenses = expenses
      save(this.expenses)
    }
  }
})

