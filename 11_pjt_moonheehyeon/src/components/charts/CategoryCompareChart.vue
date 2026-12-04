<template>
  <div class="chart-card">
    <h2>장르별 평균 흥행 매출액</h2>
  <Bar
    ref="chartRef"
    :data="data"
    :options="options"
  />

  <button class="download-btn" @click="downloadChart">
    📥 차트 이미지 저장
  </button>
    
  </div>
</template>

<script setup>
  // 분류별 비교 (Chart.js)
  import { computed, ref } from 'vue'
  import { Bar } from 'vue-chartjs'
  import './chartjs'

  const props = defineProps({ items: { type: Array, required: true } })

  // Chart.js data: { labels: [...], datasets: [{ label, data: [...] }] }
  const data = computed(() => {
    const groups = {}

    for (const item of props.items) {
      for (const genre of item.genres) {
        if (!groups[genre]) {
          groups[genre] = {
            sum: 0,
            count: 0
          }
        }

        groups[genre].sum += Number(item.box_office_revenue_krw)
        groups[genre].count++
      }
    }

    const labels = Object.keys(groups)

    const averages = labels.map(genre => {
      return groups[genre].sum / groups[genre].count / 100000000
    })

    return {
      labels: labels,
      datasets: [
        {
          label: '평균 흥행 매출액 (억 원)',
          data: averages,
          backgroundColor: '#e50914',
          borderRadius: 6
        }
      ]
    }
  })

  const options = computed(() => ({
    responsive: true,
    maintainAspectRatio: true,
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }))

  const chartRef = ref(null)

  const downloadChart = function () {
    const chart = chartRef.value?.chart

    if (!chart) return

    const link = document.createElement('a')

    link.href = chart.toBase64Image()
    link.download = '장르별_흥행매출.png'

    link.click()
  }
</script>

<style scoped>
.download-btn {
  display: block;
  margin: 20px auto 0;
}
</style>

