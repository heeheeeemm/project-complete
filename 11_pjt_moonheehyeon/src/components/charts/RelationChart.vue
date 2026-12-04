<template>
  <div class="chart-card">
    <h2>리뷰 수와 흥행 매출액의 관계</h2>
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
  // 지표 간 관계 (ECharts)
  import { computed, ref } from 'vue'
  import EChart from './EChart.vue'

  const props = defineProps({ items: { type: Array, required: true } })

  // ECharts option: { xAxis, yAxis, series: [...] } — https://echarts.apache.org/en/option.html
  const option = computed(() => {
    const groups = {}

    for (const item of props.items) {
      const group = Math.floor(item.number_of_reviews / 5000)

      if (!groups[group]) {
        groups[group] = {
          reviews: 0,
          revenue: 0,
          count: 0
        }
      }

      groups[group].reviews += Number(item.number_of_reviews)
      groups[group].revenue += Number(item.box_office_revenue_krw)
      groups[group].count++
    }

    const points = Object.values(groups).map(group => [
      group.reviews / group.count,
      group.revenue / group.count / 100000000
    ])

    return {
      backgroundColor: 'transparent',

      tooltip: {
        trigger: 'item'
      },

      xAxis: {
        type: 'value',
        name: '평균 리뷰 수',
        nameLocation: 'middle',
        nameGap: 30
      },

      yAxis: {
        type: 'value',
        name: '평균 매출액 (억 원)'
      },

      series: [
        {
          type: 'scatter',
          data: points,
          symbolSize: 12,
          itemStyle: {
            color: '#e50914',
            opacity: 0.7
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

    link.download = '리뷰수_흥행매출_관계.png'

    link.click()
  }
</script>

<style scoped>
  .download-btn {
    display: block;
    margin: 20px auto 0;
  }
</style>
