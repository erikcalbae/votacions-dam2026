<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import Chart from 'chart.js/auto'
import { useAppStore } from '@/stores/app'

const store = useAppStore()
const canvas = ref(null)
let chart = null
const labels = ['Opció 1', 'Opció 2', 'Opció 3', 'Opció 4']
const colors = ['#147d78', '#e7a943', '#5479aa', '#d16f63']

onMounted(() => {
  chart = new Chart(canvas.value, {
    type: 'bar',
    data: {
      labels,
      datasets: [{ label: 'Vots', data: [...store.votos], backgroundColor: colors, borderRadius: 8, maxBarThickness: 54 }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
    },
  })
})

watch(() => store.votos, (votes) => {
  if (!chart) return
  chart.data.datasets[0].data = [...votes]
  chart.update()
}, { deep: true })

onBeforeUnmount(() => chart?.destroy())
</script>

<template>
  <div class="chart-wrap">
    <canvas ref="canvas" aria-label="Gràfic de vots per opció" role="img"></canvas>
  </div>
</template>

<style scoped>
.chart-wrap { position: relative; width: 100%; height: 330px; margin-top: 18px; }
</style>
