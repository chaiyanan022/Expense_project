<script setup>
import { computed } from 'vue'
import { useCategoriesStore } from '@/stores/categories'
import { Pie } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  CategoryScale,
} from 'chart.js'
import ChartDataLabels from 'chartjs-plugin-datalabels'

ChartJS.register(Title, Tooltip, Legend, ArcElement, CategoryScale, ChartDataLabels)

const props = defineProps({
  expenses: {
    type: Array,
    required: true
  }
})

const categoriesStore = useCategoriesStore()

const pieData = computed(() => {
  const map = {}

  props.expenses.forEach(e => {
    const category = categoriesStore.findCategoryById(e.categoryId)
    if (!category) return

    if (!map[category.id]) {
      map[category.id] = {
        name: category.name,
        total: 0,
        color: category.color
      }
    }
    map[category.id].total += Number(e.amount)
  })

  const labels = []
  const values = []
  const colors = []

  Object.values(map).forEach(item => {
    labels.push(item.name)
    values.push(item.total)
    colors.push(item.color)
  })

  return {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: colors
      }
    ]
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'right',
      labels: {
        font: {
          size: 18,
          padding: 20
        },
        generateLabels: (chart) => {
          const dataset = chart.data.datasets[0]

          return chart.data.labels.map((label, i) => {
            const value = dataset.data[i]
            return {
              text: `${label}: ${value} Baht`,
              fillStyle: dataset.backgroundColor[i],
              strokeStyle: dataset.backgroundColor[i],
              index: i
            }
          })
        }
      },
      onClick: null
    },
    tooltip: {
      enabled: true,
      bodyFont: {
        size: 16,
        weight: 'bold'
      },
      titleFont: {
        size: 18,
        weight: 'bold'
      },
      callbacks: {
        label: function (context) {
          const total = context.dataset.data.reduce((sum, val) => sum + val, 0)
          const value = context.raw
          const percent = ((value / total) * 100).toFixed(1)

          return `${context.label}: ${value} Baht (${percent}%)`
        }
      }
    },
    datalabels: {
      color: '#000',
      font: { weight: 'bold', size: 16 },
      anchor: 'center',
      align: 'center',
      offset: 5,
      formatter: (value, context) => {
        const total = context.dataset.data.reduce((sum, val) => sum + val, 0)
        const percent = ((value / total) * 100).toFixed(1)
        if (percent < 10) return ''
        return `${percent}%`
      }
    }
  }
}
</script>

<template>
  <div class="p-4">
    <h2 class="text-2xl font-bold mb-4 text-center">Expenses Dashboard</h2>

    <div class="flex justify-center">
      <div class="w-full max-w-[700px] mx-auto p-6 bg-white rounded-xl shadow flex items-center justify-center ">
        <!-- ถ้าไม่มี expense -->
        <div v-if="props.expenses.length === 0"
          class="text-gray-500 text-center text-lg min-h-[600px] flex items-center">
          No expenses yet. Add your first expense!
        </div>

        <!-- ถ้ามี expense -->
        <Pie v-else :data="pieData" :options="chartOptions" class="w-full max-w-[600px]" />
      </div>
    </div>
  </div>
</template>

<style scoped></style>
