<template>
  <section>
    <h1>영화 데이터 인사이트</h1>

    <p>
      영화의 흥행 성적과 평점, 장르별 특징을 분석합니다.
    </p>

    <div class="dashboard-filters">
      <div>
        <label>장르</label>

        <select v-model="selectedGenre">
          <option
            v-for="genre in genres"
            :key="genre"
            :value="genre"
          >
            {{ genre }}
          </option>
        </select>
      </div>

      <div>
        <label>개봉 연도</label>

        <select v-model="selectedYear">
          <option
            v-for="year in years"
            :key="year"
            :value="year"
          >
            {{ year }}
          </option>
        </select>
      </div>

      <div>
        <label>최소 평점 : {{ minRating }}</label>

        <input
          type="range"
          v-model.number="minRating"
          min="0"
          max="5"
          step="0.1"
        >
      </div>

      <button @click="resetFilters">
        초기화
      </button>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <p>전체 영화 수</p>
        <h2>{{ filtered.length.toLocaleString() }}편</h2>
      </div>

      <div class="stat-card">
        <p>평균 평점</p>
        <h2>{{ averageRating }}점</h2>
      </div>

      <div class="stat-card">
        <p>평균 흥행 매출액</p>
        <h2>{{ averageRevenue }}억 원</h2>
      </div>

      <div class="stat-card">
        <p>평균 리뷰 수</p>
        <h2>{{ averageReviews.toLocaleString() }}개</h2>
      </div>
    </div>

    <p v-if="filtered.length === 0">
      조건에 해당하는 영화가 없습니다.
    </p>

    <div v-else class="charts-grid">
      <CategoryCompareChart :items="filtered" />
      <RelationChart :items="filtered" />
      <TrendChart :items="filtered" />
    </div>
  </section>
</template>

<script setup>
  import { ref, computed } from 'vue'
  import CategoryCompareChart from '@/components/charts/CategoryCompareChart.vue'
  import RelationChart from '@/components/charts/RelationChart.vue'
  import TrendChart from '@/components/charts/TrendChart.vue'

  // App 이 내려 주는 항목 데이터
  const props = defineProps({ items: { type: Array, required: true } })

  // 필터를 적용한 항목 — 지금은 필터 없이 전체
  const filtered = computed(() => {
    return props.items.filter(item => {
      const matchGenre =
        selectedGenre.value === '전체' ||
        item.genres.includes(selectedGenre.value)

      const matchYear =
        selectedYear.value === '전체' ||
        Number(item.release_year) === Number(selectedYear.value)

      const matchRating =
        item.rating >= minRating.value

      return matchGenre && matchYear && matchRating
    })
  })

  const averageRating = computed(() => {
    if (filtered.value.length === 0) return 0

    const sum = filtered.value.reduce(
      (total, item) => total + Number(item.rating), 0
    )

    return (sum / filtered.value.length).toFixed(2)
  })

  const averageRevenue = computed(() => {
    if (filtered.value.length === 0) return 0

    const sum = filtered.value.reduce(
      (total, item) =>
        total + Number(item.box_office_revenue_krw), 0
    )

    return (
      sum / filtered.value.length / 100000000
    ).toFixed(1)
  })

  const averageReviews = computed(() => {
    if (filtered.value.length === 0) return 0

    const sum = filtered.value.reduce(
      (total, item) =>
        total + Number(item.number_of_reviews), 0
    )

    return Math.round(sum / filtered.value.length)
  })

  const resetFilters = function () {
    selectedGenre.value = '전체'
    selectedYear.value = '전체'
    minRating.value = 0
  }

  // 필터 변수 추가
  const selectedGenre = ref('전체')
  const selectedYear = ref('전체')
  const minRating = ref(0)
  
  // 장르 및 연도 목록 만들기
  const genres = computed(() => {
    return [
      '전체',
      ...new Set(props.items.flatMap(item => item.genres))
    ]
  })

  const years = computed(() => {
    return [
      '전체',
      ...new Set(
        props.items.map(item => item.release_year)
      )
    ]
  })
</script>

<style scoped>
  .dashboard-filters {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
    padding: 20px;
    border: 1px solid #ddd;
    border-radius: 12px;
    margin-bottom: 24px;
  }

  label {
    display: block;
    font-size: 14px;
    margin-bottom: 8px;
  }

  select,
  button {
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 8px;
  }

  button {
    cursor: pointer;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
    margin-bottom: 24px;
  }

  .stat-card {
    border: 1px solid #ddd;
    border-radius: 12px;
    padding: 20px;
  }

  .stat-card p {
    color: #888;
    font-size: 14px;
  }

  .stat-card h2 {
    color: #e50914;
  }

  .charts-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }

  .charts-grid :deep(.chart-card) {
    border: 1px solid #ddd;
    border-radius: 12px;
    padding: 20px;
    min-width: 0;
  }

  .charts-grid :deep(.chart-card:first-child) {
    grid-column: 1 / -1;
  }

  @media (max-width: 768px) {
    .stats-grid,
    .charts-grid {
      grid-template-columns: 1fr;
    }
  }
</style>

