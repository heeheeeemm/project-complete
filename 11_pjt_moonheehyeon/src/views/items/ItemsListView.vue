<template>
  <section>
    <h1>영화 탐색</h1>

    <div class="filters">
      <select v-model="selectedGenre">
        <option
          v-for="genre in genres"
          :key="genre"
          :value="genre"
        >
          {{ genre }}
        </option>
      </select>

      <input
        type="text"
        v-model="keyword"
        placeholder="영화 제목을 검색하세요"
      >
    </div>

    <p>총 {{ filteredItems.length.toLocaleString() }}편</p>

    <div class="movie-grid">
      <RouterLink
        v-for="item in pagedItems"
        :key="item.id"
        :to="{
          name: 'ItemDetail',
          params: { itemId: item.id }
        }"
      >
        <ItemCard :item="item" />
      </RouterLink>
    </div>

    <p v-if="filteredItems.length === 0">
      검색 결과가 없습니다.
    </p>

    <div v-if="totalPages > 0" class="pagination">
      <button
        @click="page--"
        :disabled="page === 1"
      >
        이전
      </button>

      <span>{{ page }} / {{ totalPages }}</span>

      <button
        @click="page++"
        :disabled="page >= totalPages"
      >
        다음
      </button>
    </div>
  </section>
</template>

<script setup>
import ItemCard from '@/components/items/ItemCard.vue'
import { ref, computed, watch } from 'vue'
import { RouterLink } from 'vue-router'

// App 이 내려 주는 항목 데이터
const props = defineProps({ items: { type: Array, required: true } })

// 선택한 장르
const selectedGenre = ref('전체')

// 검색어
const keyword = ref('')

// 현재 페이지
const page = ref(1)

// 한 페이지에 보여줄 영화 수
const pageSize = 12

// 장르 목록 생성
const genres = computed(() => {
  return [
    '전체',
    ...new Set(
      props.items.flatMap(item => item.genres)
    )
  ]
})

// 장르 필터링 및 검색
const filteredItems = computed(() => {
  return props.items.filter(item => {

    const matchGenre =
      selectedGenre.value === '전체' ||
      item.genres.includes(selectedGenre.value)

    const matchKeyword =
      item.title.toLowerCase().includes(
        keyword.value.trim().toLowerCase()
      )

    return matchGenre && matchKeyword
  })
})

// 페이지네이션 구현
const totalPages = computed(() => {
  return Math.ceil(filteredItems.value.length / pageSize)
})

const pagedItems = computed(() => {
  const start = (page.value - 1) * pageSize

  return filteredItems.value.slice(
    start,
    start + pageSize
  )
})

watch([selectedGenre, keyword], () => {
  page.value = 1
})
</script>

<style scoped>
.filters {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.filters input,
.filters select {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.movie-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.movie-grid a {
  color: inherit;
  text-decoration: none;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 30px;
}

button {
  padding: 8px 16px;
  cursor: pointer;
}
</style>
