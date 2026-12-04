<template>
  <nav class="navbar">
    <RouterLink :to="{ name: 'Landing' }">CineLog</RouterLink>
    <RouterLink :to="{ name: 'ItemsList' }">영화 탐색</RouterLink>
    <RouterLink :to="{ name: 'Insights' }">영화 분석</RouterLink>
    <RouterLink :to="{ name: 'PostsList' }">커뮤니티</RouterLink>
  </nav>
</template>

<script setup>
// 서비스 이름과 메뉴 이름은 고른 데이터셋에 맞게 바꾼다.
import { RouterLink } from 'vue-router'
</script>
