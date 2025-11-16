<script setup>
import { useExpensesStore } from '@/stores/expenses'
import { useCategoriesStore } from '@/stores/categories'
import { ref, defineProps, defineEmits } from 'vue'

const expensesStore = useExpensesStore()
const categoriesStore = useCategoriesStore()

const emit = defineEmits(['edit'])
const props = defineProps({
  expenses: {
    type: Object,
    required: true
  }
})

const expandedId = ref(null)

function toggleExpand(id) {
  expandedId.value = expandedId.value === id ? null : id
}

function editItem(e) {
  emit('edit', e)
}

function remove(id) { expensesStore.deleteExpense(id) }
</script>

<template>
  <div class="space-y-3">
    <div v-if="expenses.length === 0" class="text-center text-gray-500 py-10 bg-white rounded-xl shadow-md">
      No expenses yet. Add your first expense!
    </div>
    <div v-else>
      <div v-for="e in expenses" :key="e.id"
        class="bg-white rounded-xl shadow-md hover:shadow-xl transition-all p-5 cursor-pointer border"
        :style="{ borderColor: categoriesStore.findCategoryById(e.categoryId)?.color || '#ddd' }">
        <!-- Title Row -->
        <div @click="toggleExpand(e.id)">
          <div class="flex justify-between items-center">
            <p class="font-semibold text-gray-800 text-lg">
              {{ e.title }}
            </p>

            <span class="text-gray-500 transition-transform" :class="expandedId === e.id ? 'rotate-180' : ''">
              ▼
            </span>
          </div>

          <!-- Expanded Section -->
          <div v-if="expandedId === e.id" class="mt-3 text-gray-700 space-y-2 border-t pt-3">
            <div class="w-1/3">
              <p class="flex justify-between">
                <span class="font-medium">Amount</span>
                <span class="text-gray-800 font-semibold">{{ e.amount }} Baht</span>
              </p>

              <p class="flex justify-between">
                <span class="font-medium">Category</span>
                <span>{{ categoriesStore.findCategoryById(e.categoryId)?.name }}</span>
              </p>

              <p class="flex justify-between">
                <span class="font-medium">Date</span>
                <span>{{ e.date }}</span>
              </p>

              <p>
                <span class="font-medium">Note:</span>
                <span class="ml-1">{{ e.note || '-' }}</span>
              </p>

              <!-- Buttons -->
              <div class="flex gap-2 mt-4">
                <button @click.stop="editItem(e)"
                  class="px-4 py-1.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                  Edit
                </button>

                <button @click.stop="remove(e.id)"
                  class="px-4 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
