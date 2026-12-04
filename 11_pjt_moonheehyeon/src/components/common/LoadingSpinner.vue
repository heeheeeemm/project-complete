<template>
  <p>{{ message }}</p>
</template>

<script setup>
// 로딩 표시. 필요하면 애니메이션 등으로 바꾼다.
defineProps({ message: { type: String, default: '불러오는 중...' } })
</script>
