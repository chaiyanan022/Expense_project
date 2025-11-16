<script setup>
import ExpenseList from '@/components/ExpenseList.vue'
import ExpenseForm from '@/components/ExpenseForm.vue'
import Dashboard from '@/components/Dashboard.vue'
import { useExpensesStore } from '@/stores/expenses'
import { ref, onMounted, computed } from 'vue'
const expensesStore = useExpensesStore()

const expensesList = ref([])
const showExpenseForm = ref(false)
const editingExpense = ref(null)

const sortBy = ref('latest')
const startDate = ref('')
const endDate = ref('')

onMounted(() => {
  expensesList.value = expensesStore.expenses
})


function openAddForm() {
  editingExpense.value = null
  showExpenseForm.value = true
}

function openEditForm(expense) {
  editingExpense.value = { ...expense }
  showExpenseForm.value = true
}

function clearSortAndFilter() {
  sortBy.value = 'latest'
  startDate.value = ''
  endDate.value = ''
}

const filteredExpenses = computed(() => {
  let list = [...expensesStore.expenses]

  if (startDate.value) {
    list = list.filter(e => e.date >= startDate.value)
  }
  if (endDate.value) {
    list = list.filter(e => e.date <= endDate.value)
  }

  switch (sortBy.value) {
    case 'latest':
      list.reverse()
      break
    case 'newest':
      list.sort((a, b) => (b.date > a.date ? 1 : -1))
      break
    case 'oldest':
      list.sort((a, b) => (a.date > b.date ? 1 : -1))
      break
    case 'amount-high':
      list.sort((a, b) => b.amount - a.amount)
      break
    case 'amount-low':
      list.sort((a, b) => a.amount - b.amount)
      break
  }

  return list
})
</script>

<template>
  <div class="min-h-screen bg-gray-100 text-gray-800 p-6 mx-auto space-y-8">
    <!-- Dashboard Section -->
    <section>
      <Dashboard :expenses="filteredExpenses" />
    </section>

    <!-- Main Panel -->
    <section class="max-w-2xl mx-auto space-y-6">
      <!-- Add Button -->
      <div class="mb-4 flex justify-end">
        <button @click="openAddForm"
          class="w-full md:w-1/4 bg-blue-600 text-white py-2 rounded-lg shadow hover:bg-blue-700 transition">
          Add New Expense
        </button>
      </div>

      <!-- Sort & Filter Card -->
      <div class="bg-white p-5 rounded-xl shadow space-y-5 border border-gray-200">
        <h2 class="text-lg font-semibold mb-1">Sort & Filter</h2>

        <div class="grid grid-cols-8 gap-4">
          <!-- Sort By -->
          <div class="col-span-3">
            <label class="text-sm font-medium">Sort By</label>
            <div class="relative">
              <select v-model="sortBy"
                class="mt-1 w-full p-2 pr-10 border rounded-lg focus:ring-2 appearance-none focus:ring-blue-500 focus:border-blue-500">
                <option value="latest">Latest</option>
                <option value="newest">Date: Newest → Oldest</option>
                <option value="oldest">Date: Oldest → Newest</option>
                <option value="amount-high">Amount: High → Low</option>
                <option value="amount-low">Amount: Low → High</option>
              </select>

              <!-- custom dropdown icon -->
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" viewBox="0 0 16 16">
                <path
                  d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z" />
              </svg>
            </div>
          </div>

          <!-- Start Date -->
          <div class="col-span-2">
            <label class="text-sm font-medium">Start Date</label>
            <input type="date" v-model="startDate"
              class="mt-1 w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
          </div>

          <!-- End Date -->
          <div class="col-span-2">
            <label class="text-sm font-medium">End Date</label>
            <input type="date" v-model="endDate"
              class="mt-1 w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
          </div>

          <!-- Clear button -->
          <div class="flex items-end">
            <button @click="clearSortAndFilter"
              class="w-full bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition">
              Clear
            </button>
          </div>
        </div>
      </div>

      <!-- Expense List -->
      <div>
        <ExpenseList :expenses="filteredExpenses" @edit="openEditForm" />
      </div>

      <!-- Expense Form Modal -->
      <div>
        <ExpenseForm v-if="showExpenseForm" :expense="editingExpense"
          @close="showExpenseForm = false, editingExpense = null" />
      </div>
    </section>
  </div>
</template>

<style scoped></style>
