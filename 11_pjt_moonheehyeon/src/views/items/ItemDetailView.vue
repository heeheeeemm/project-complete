<template>
  <section>
    <p v-if="!item">
      영화를 찾을 수 없습니다.

      <RouterLink :to="{ name: 'ItemsList' }">
        목록으로
      </RouterLink>
    </p>

    <template v-else>
      <h1>{{ item.title }}</h1>

      <p>장르 : {{ item.genre }}</p>
      <p>개봉 연도 : {{ item.release_year }}년</p>
      <p>평점 : ⭐ {{ item.rating }}</p>
      <p>플랫폼 : {{ item.platform }}</p>

      <p>
        흥행 매출 :
        {{ Number(item.box_office_revenue_krw).toLocaleString() }}원
      </p>

      <p>
        리뷰 수 :
        {{ Number(item.number_of_reviews).toLocaleString() }}개
      </p>

      <!-- 영화 상세 비교 차트 추가 -->
      <ItemCompareChart
        :item="item"
        :items="items"
      />

      <RouterLink
        :to="{
          name: 'PostWrite',
          params: { itemId: item.id }
        }"
      >
        리뷰 작성하기
      </RouterLink>

      <hr>

      <RouterLink :to="{ name: 'ItemsList' }">
        영화 목록으로 돌아가기
      </RouterLink>
    </template>
  </section>
</template>

<script setup>
  import { computed } from 'vue'
  import { RouterLink, useRoute } from 'vue-router'
  import ItemCompareChart from '@/components/charts/ItemCompareChart.vue'

  const props = defineProps({ items: { type: Array, required: true } })
  const route = useRoute()

  const item = computed(() => {
    
    return props.items.find(
      movie => String(movie.id) === route.params.itemId
    )
  })
</script>
