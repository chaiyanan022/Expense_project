<script setup>
import { ref } from 'vue'
import { useCategoriesStore } from '@/stores/categories'
import CategoryForm from '@/components/CategoryForm.vue'

const categoriesStore = useCategoriesStore()

const showCategoryForm = ref(false)
const editingCategory = ref(null)
const message = ref('')

function openAddForm() {
    editingCategory.value = null
    showCategoryForm.value = true
}

function openEditForm(cat) {
    editingCategory.value = { ...cat }
    showCategoryForm.value = true
}

function saveCategory(category) {
    if (editingCategory.value) {
        categoriesStore.updateCategory(editingCategory.value.id, category)
    } else {
        categoriesStore.addCategory(category)
    }
}

function removeCategory(id) {
    try {
        categoriesStore.deleteCategory(id)
        message.value = ''
    } catch (error) {
        message.value = error.message
        setTimeout(() => {
            message.value = ''
        }, 3000)
    }
}
</script>

<template>
    <div class="max-w-xl mx-auto p-4 space-y-6">

        <!-- Header -->
        <div class="flex justify-between items-center">
            <h1 class="text-2xl font-bold text-gray-800">Manage Categories</h1>

            <button @click="openAddForm"
                class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                Add New Category
            </button>
        </div>

        <!-- Message -->
        <div v-show="message" class="bg-red-100 text-red-700 p-3 rounded-lg border border-red-200">
            {{ message }}
        </div>

        <!-- Category List -->
        <div class="space-y-3">
            <div v-if="categoriesStore.categories.length === 0"
                class="text-center text-gray-500 py-10 bg-white rounded-xl shadow-md">
                No categories yet. Add your first category!
            </div>
            <div v-else>
                <div v-for="c in categoriesStore.categories" :key="c.id"
                    class="flex justify-between items-center bg-white p-4 rounded-xl shadow hover:shadow-md transition">
                    <!-- category left -->
                    <div class="flex items-center gap-3">
                        <div class="w-7 h-7 rounded-full border shadow-sm" :style="{ backgroundColor: c.color }"></div>

                        <p class="font-medium text-gray-800">{{ c.name }}</p>
                    </div>

                    <!-- buttons -->
                    <div class="flex gap-4">
                        <button @click="openEditForm(c)" class="text-blue-600 hover:text-blue-800 font-medium">
                            Edit
                        </button>

                        <button @click="removeCategory(c.id)" class="text-red-500 hover:text-red-700 font-medium">
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Modal -->
        <CategoryForm v-if="showCategoryForm" :category="editingCategory" @close="showCategoryForm = false"
            @save="saveCategory" />
    </div>
</template>

<style scoped></style>