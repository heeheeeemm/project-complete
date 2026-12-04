<template>
  <div ref="el" :style="{ width: '100%', height }"></div>
</template>

<script setup>
// ECharts 공통 래퍼 — option 을 받아 차트를 그리고, option 이 바뀌면 다시 그린다.
// 사용: <EChart :option="option" height="360px" />
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import * as echarts from 'echarts'

const props = defineProps({
  option: { type: Object, required: true },
  height: { type: String, default: '360px' },
})

const el = ref(null)
const chart = shallowRef(null)
let observer

onMounted(() => {
  chart.value = echarts.init(el.value, 'dark')
  chart.value.setOption(props.option)
  // 화면 크기가 바뀌면 차트 크기도 맞춘다
  observer = new ResizeObserver(() => chart.value?.resize())
  observer.observe(el.value)
})

watch(() => props.option, (option) => chart.value?.setOption(option, { notMerge: true }))

onBeforeUnmount(() => {
  observer?.disconnect()
  chart.value?.dispose()
})

// 부모 컴포넌트에서 ECharts 인스턴스에 접근할 수 있게 한다 (예: getDataURL)
defineExpose({ chart })
</script>
