import { defineStore } from 'pinia'
import { useExpensesStore } from './expenses'

const CATEGORY_KEY = 'categories'

const DEFAULT_CATEGORIES = [
    { id: 1, name: 'Food', color: '#F87171' },
    { id: 2, name: 'Transport', color: '#60A5FA' },
    { id: 3, name: 'Entertainment', color: '#FBBF24' },
    { id: 4, name: 'Utilities', color: '#34D399' },
    { id: 5, name: 'Shopping', color: '#A78BFA' },
    { id: 6, name: 'Health', color: '#F472B6' },
    { id: 7, name: 'Education', color: '#FACC15' },
    { id: 8, name: 'Others', color: '#9CA3AF' }
]

function load() {
    const data = JSON.parse(localStorage.getItem(CATEGORY_KEY) || 'null')
    if (data === null) {
        save(DEFAULT_CATEGORIES)
        return DEFAULT_CATEGORIES
    }
    return data
}

function save(data) {
    localStorage.setItem(CATEGORY_KEY, JSON.stringify(data))
}

export const useCategoriesStore = defineStore('categories', {
    state: () => ({
        categories: load()
    }),
    actions: {
        isCategoryUsed(id) {
            const expensesStore = useExpensesStore()
            return expensesStore.expenses.some(e => e.categoryId === id)
        },

        findCategoryById(id) {
            if (!id) return
            return this.categories.find(c => c.id === id)
        },

        findCategoryIndexByName(name) {
            if (!name || !name.trim()) return
            const lower = name.toLowerCase()
            return this.categories.findIndex(c => c.name.toLowerCase() === lower)
        },

        addCategory(category) {
            const idx = this.findCategoryIndexByName(category?.name)
            if (idx !== -1) {
                this.updateCategory(this.categories[idx].id, category)
                return
            }
            const lastCategory = this.categories[this.categories.length - 1]
            const newId = lastCategory ? lastCategory.id + 1 : 1
            const newCategory = {
                id: newId,
                name: category.name.trim(),
                color: category.color && category.color.trim() !== '' ? category.color : '#ffffff'
            }
            this.categories.push(newCategory)
            save(this.categories)
        },
        updateCategory(id, data) {
            const idx = this.categories.findIndex(c => c.id === id)
            if (idx !== -1) {
                const color = data.color && data.color.trim() !== '' ? data.color : this.categories[idx].color
                this.categories[idx] = { ...this.categories[idx], ...data, color }
                save(this.categories)
            }
        },
        deleteCategory(id) {
            if (this.isCategoryUsed(id)) {
                throw new Error('Cannot delete a category that is currently in use in the Expense list.')
            }
            this.categories = this.categories.filter(c => c.id !== id)
            save(this.categories)
        }
    }
})
