<script setup>
import { ref, onMounted, defineProps, defineEmits } from 'vue'

const props = defineProps({
  category: { type: Object, default: null }
})
const emit = defineEmits(['close', 'save'])

const form = ref({
  name: '',
  color: '#ffffff'
})

const error = ref('')

onMounted(() => {
  if (props.category) form.value = { ...props.category }
})


function saveCategory() {
  error.value = ''

  if (!form.value.name.trim()) {
    error.value = "Category name is required"
    return
  }

  emit('save', { ...form.value })
  emit('close')
}
</script>

<template>
  <div class="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
    <div class="bg-white p-6 rounded-xl w-full max-w-md shadow-xl space-y-5 relative">

      <!-- Close Button -->
      <button @click="$emit('close')" class="absolute right-3 top-3 text-gray-600 hover:text-black">
        ✕
      </button>

      <!-- Title -->
      <h2 class="text-xl font-bold text-center">
        {{ props.category ? 'Edit Category' : 'Add Category' }}
      </h2>

      <!-- Form Fields -->
      <div class="space-y-4">
        <!-- Name -->
        <div>
          <input v-model="form.name" placeholder="Category name"
            class="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none" />
          <p v-if="error" class="text-red-500 text-sm mt-1">{{ error }}</p>
        </div>

        <!-- Color Picker -->
        <label class="flex items-center gap-3 border p-2 rounded cursor-pointer hover:bg-gray-50">
          <span class="text-gray-600">Color:</span>
          <div class="w-6 h-6 rounded-full border" :style="{ backgroundColor: form.color }"></div>
          <input v-model="form.color" type="color" class="opacity-0 w-0 h-0" />
        </label>
      </div>

      <!-- Save Button -->
      <button @click="saveCategory" class="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition">
        {{ props.category ? 'Save Changes' : 'Add Category' }}
      </button>

    </div>
  </div>
</template>

<style scoped></style>