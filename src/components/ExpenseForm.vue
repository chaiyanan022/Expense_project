<script setup>
import { ref, onMounted, defineProps, defineEmits } from 'vue'
import { useCategoriesStore } from '@/stores/categories'
import { useExpensesStore } from '@/stores/expenses'

const categoriesStore = useCategoriesStore()
const expensesStore = useExpensesStore()

const emit = defineEmits(['close'])

const props = defineProps({
    expense: { type: Object, default: null }
})

const form = ref({
    title: '',
    amount: null,
    categoryId: '',
    date: '',
    note: ''
})

const errors = ref({
    title: '',
    amount: '',
    categoryId: '',
    date: ''
})

onMounted(() => {
    if (props.expense) form.value = { ...props.expense }
})

function validateForm() {
    errors.value = {
        title: '',
        amount: '',
        categoryId: '',
        date: ''
    }

    let valid = true

    if (!form.value.title) {
        errors.value.title = "Title is required"
        valid = false
    }

    if (!form.value.amount) {
        errors.value.amount = "Amount is required"
        valid = false
    }

    if (!form.value.categoryId) {
        errors.value.categoryId = "Please select a category"
        valid = false
    }

    if (!form.value.date) {
        errors.value.date = "Date is required"
        valid = false
    }

    return valid
}

function saveExpense() {
    if (!validateForm()) return

    if (props.expense) {
        expensesStore.updateExpense(props.expense.id, form.value)
    } else {
        expensesStore.addExpense(form.value)
    }

    emit('close')
}
</script>

<template>
    <div class="fixed inset-0 z-50 bg-black/30 flex items-center justify-center">
        <div class="bg-white p-6 rounded-xl w-full max-w-md shadow-xl space-y-5 relative">

            <!-- Close Button -->
            <button class="absolute right-3 top-3 text-gray-600 hover:text-black" @click="$emit('close')">
                ✕
            </button>

            <!-- Title -->
            <h2 class="text-xl font-bold text-center">
                {{ props.expense ? "Edit Expense" : "Add Expense" }}
            </h2>

            <!-- Form Fields -->
            <div class="space-y-4">
                <!-- Title -->
                <div>
                    <input v-model="form.title" placeholder="Title"
                        class="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none" />
                    <p v-if="errors.title" class="text-red-500 text-sm mt-1">{{ errors.title }}</p>
                </div>

                <!-- Amount -->
                <div>
                    <input v-model.number="form.amount" placeholder="Amount" type="number"
                        class="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none" />
                    <p v-if="errors.amount" class="text-red-500 text-sm mt-1">{{ errors.amount }}</p>
                </div>

                <!-- Category -->
                <div>
                    <select v-model="form.categoryId"
                        class="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none">
                        <option value="">Select category</option>
                        <option v-for="c in categoriesStore.categories" :key="c.id" :value="c.id">
                            {{ c.name }}
                        </option>
                    </select>
                    <p v-if="errors.categoryId" class="text-red-500 text-sm mt-1">{{ errors.categoryId }}</p>
                </div>

                <!-- Date -->
                <div>
                    <input v-model="form.date" type="date"
                        class="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none" />
                    <p v-if="errors.date" class="text-red-500 text-sm mt-1">{{ errors.date }}</p>
                </div>

                <!-- Note -->
                <div>
                    <textarea v-model="form.note" placeholder="Note (optional)" rows="3"
                        class="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"></textarea>
                </div>
            </div>

            <!-- Save Button -->
            <button @click="saveExpense"
                class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
                {{ props.expense ? "Save Changes" : "Add Expense" }}
            </button>

        </div>
    </div>
</template>

<style scoped></style>
