
<template>
  <div class="compare-card">
    <h2>같은 장르 영화와 비교</h2>

    <p>비교 대상 영화 : {{ sameGenreItems.length }}편</p>

    <div
      v-for="metric in metrics"
      :key="metric.label"
      class="metric"
    >
      <h3>{{ metric.label }}</h3>

      <div class="bar-row">
        <span>선택 영화</span>

        <div class="bar-track">
          <div
            class="movie-bar"
            :style="{
              width: getWidth(metric.value, metric) + '%'
            }"
          ></div>
        </div>

        <span>
          {{ metric.value.toLocaleString() }}{{ metric.unit }}
        </span>
      </div>

      <div class="bar-row">
        <span>장르 평균</span>

        <div class="bar-track">
          <div
            class="average-bar"
            :style="{
              width: getWidth(metric.average, metric) + '%'
            }"
          ></div>
        </div>

        <span>
          {{ metric.average.toLocaleString() }}{{ metric.unit }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
    import { computed } from 'vue'

    const props = defineProps({
    item: { type: Object, required: true },
    items: { type: Array, required: true }
    })

    // 장르가 하나 이상 겹치는 다른 영화
    const sameGenreItems = computed(() => {
    return props.items.filter(movie =>
        movie.id !== props.item.id &&
        movie.genres.some(genre =>
        props.item.genres.includes(genre)
        )
    )
    })

    // 평균 계산 함수
    const getAverage = function (field) {
    const rows = sameGenreItems.value

    if (rows.length === 0) return 0

    const sum = rows.reduce(
        (total, movie) => total + Number(movie[field]), 0
    )

    return sum / rows.length
    }

    // 비교할 지표
    const metrics = computed(() => [
    {
        label: '평점',
        value: Number(props.item.rating),
        average: Number(getAverage('rating').toFixed(2)),
        unit: '점'
    },
    {
        label: '흥행 매출액',
        value: Number(
        (props.item.box_office_revenue_krw / 100000000).toFixed(1)
        ),
        average: Number(
        (getAverage('box_office_revenue_krw') / 100000000).toFixed(1)
        ),
        unit: '억 원'
    },
    {
        label: '리뷰 수',
        value: Number(props.item.number_of_reviews),
        average: Math.round(getAverage('number_of_reviews')),
        unit: '개'
    }
    ])

    // 막대 길이 계산
    const getWidth = function (value, metric) {
    const max = Math.max(
        metric.value,
        metric.average,
        1
    )

    return value / max * 100
    }
</script>

<style scoped>
    .compare-card {
    margin-top: 30px;
    padding: 30px;
    background: #222222;
    border: 1px solid #383838;
    border-radius: 16px;
    }

    .metric {
    margin-bottom: 25px;
    }

    .metric h3 {
    font-size: 16px;
    }

    .bar-row {
    display: grid;
    grid-template-columns: 80px 1fr 130px;
    align-items: center;
    gap: 15px;
    margin-bottom: 12px;
    font-size: 14px;
    }

    .bar-track {
    background: #333333;
    border-radius: 6px;
    overflow: hidden;
    }

    .movie-bar {
    background: #e50914;
    height: 20px;
    border-radius: 6px;
    }

    .average-bar {
    background: #777777;
    height: 20px;
    border-radius: 6px;
    }
</style>
