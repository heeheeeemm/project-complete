<template>
  <div class="chart-card">
    <h2>개봉 연도별 평균 평점 추이</h2>
    <EChart
      ref="chartRef"
      :option="option"
    />

    <button class="download-btn" @click="downloadChart">
      📥 차트 이미지 저장
    </button>
  </div>
</template>

<script setup>
  // 시간 흐름에 따른 추이 (ECharts)
  import { computed, ref } from 'vue'
  import EChart from './EChart.vue'

  const props = defineProps({ items: { type: Array, required: true } })

  // ECharts option: { xAxis, yAxis, series: [...] } — https://echarts.apache.org/en/option.html
  const option = computed(() => {
    const groups = {}

    for (const item of props.items) {
      const year = item.release_year

      if (!groups[year]) {
        groups[year] = {
          sum: 0,
          count: 0
        }
      }

      groups[year].sum += Number(item.rating)
      groups[year].count++
    }

    const years = Object.keys(groups).sort()

    const averages = years.map(year => {
      return Number(
        (groups[year].sum / groups[year].count).toFixed(2)
      )
    })

    return {
      backgroundColor: 'transparent',
      
      tooltip: {
        trigger: 'axis'
      },

      xAxis: {
        type: 'category',
        data: years
      },

      yAxis: {
        type: 'value',
        min: 0,
        max: 5,
        name: '평균 평점'
      },

      series: [
        {
          data: averages,
          type: 'line',
          smooth: false,

          itemStyle: {
            color: '#e50914'
          },

          lineStyle: {
            width: 3
          },

          areaStyle: {
            color: 'rgba(229, 9, 20, 0.1)'
          }
        }
      ]
    }
  })

  const chartRef = ref(null)

  const downloadChart = function () {
    const chart = chartRef.value?.chart

    if (!chart) return

    const link = document.createElement('a')

    link.href = chart.getDataURL({
      type: 'png',
      pixelRatio: 2,
      backgroundColor: '#222222'
    })

    link.download = '연도별_평점추이.png'

    link.click()
  }
</script>

<style scoped>
  .download-btn {
    display: block;
    margin: 20px auto 0;
  }
</style>
