<template>
  <section class="landing">
    <div class="hero">
      <div class="hero-content">

        <span class="hero-label">
          DISCOVER · ANALYZE · REVIEW
        </span>

        <h1>CINE<span>LOG</span></h1>

        <h2>데이터로 만나는 영화의 모든 순간</h2>

        <p>
          당신의 취향을 발견하고<br>
          영화 속 데이터의 가치를 탐색하세요.
        </p>

        <div class="hero-buttons">

          <RouterLink
            class="primary-btn"
            :to="{ name: 'ItemsList' }"
          >
            ▶ 영화 둘러보기
          </RouterLink>

          <RouterLink
            class="secondary-btn"
            :to="{ name: 'Insights' }"
          >
            데이터 분석하기
          </RouterLink>

        </div>
      </div>
    </div>

    <div class="summary-grid">

      <div class="summary-card">
        <span class="summary-icon">🎬</span>
        <p>전체 영화 데이터</p>
        <h2>{{ items.length.toLocaleString() }}편</h2>
      </div>

      <div class="summary-card">
        <span class="summary-icon">💬</span>
        <p>전체 리뷰 게시글</p>
        <h2>{{ posts.length }}개</h2>
      </div>

      <div class="summary-card">
        <span class="summary-icon">📊</span>
        <p>데이터 시각화</p>
        <h2>3가지 차트</h2>
      </div>

    </div>

    <div class="ranking-section">
      <h2>🔥 흥행 영화 TOP 5</h2>
      <p>흥행 매출액을 기준으로 선정한 영화입니다.</p>

      <div class="ranking-grid">
        <RouterLink
          v-for="(movie, index) in topMovies"
          :key="movie.id"
          :to="{
            name: 'ItemDetail',
            params: { itemId: movie.id }
          }"
          class="ranking-card"
        >
          <div class="ranking-poster">
            <img
              :src="getGenreImage(movie.genre)"
              :alt="movie.genre + ' 대표 이미지'"
              class="poster-image"
            >
            <span class="rank">{{ index + 1 }}</span>
          </div>

          <h3>{{ movie.title }}</h3>
          <p>{{ movie.genre }}</p>
          <p>⭐ {{ movie.rating }}</p>

          <strong class="revenue">
            {{ (movie.box_office_revenue_krw / 100000000).toFixed(1) }}억 원
          </strong>
        </RouterLink>
      </div>
    </div>
  </section>


</template>

<script setup>
  import { getGenreImage } from '@/utils/genreImages'
  import { RouterLink } from 'vue-router'
  import { computed } from 'vue'
  
  // App 이 내려 주는 상태
  const props = defineProps({
    items: { type: Array, required: true },
    posts: { type: Array, required: true },
  })

  // 흥행 매출액 기준 TOP 5
  const topMovies = computed(() => {
    return [...props.items]
      .sort((a, b) =>
        b.box_office_revenue_krw - a.box_office_revenue_krw
      )
      .slice(0, 5)
  })
</script>

<style scoped>
  .hero {
    min-height: 480px;
    display: flex;
    align-items: center;
    border-radius: 20px;
    padding: 60px;

    background: linear-gradient(
      110deg,
      #090909 10%,
      #240a0c 65%,
      #650c13 100%
    );
  }

  .hero-label {
    color: #ff4650;
    font-size: 13px;
    font-weight: bold;
    letter-spacing: 4px;
  }

  .hero h1 {
    font-size: clamp(48px, 8vw, 90px);
    line-height: 1;
    margin: 24px 0;
    font-weight: 900;
    letter-spacing: -3px;
  }

  .hero h1 span {
    color: #e50914;
  }

  .hero h2 {
    font-size: 28px;
  }

  .hero p {
    font-size: 17px;
    line-height: 1.8;
  }

  .hero-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-top: 32px;
  }

  .primary-btn,
  .secondary-btn {
    padding: 14px 24px;
    border-radius: 8px;
    font-weight: bold;
    color: white;
    transition: 0.2s;
  }

  .primary-btn {
    background: #e50914;
  }

  .secondary-btn {
    background: #333333;
  }

  .primary-btn:hover,
  .secondary-btn:hover {
    color: white;
    transform: translateY(-3px);
  }

  .summary-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
    margin-top: 30px;
  }

  .summary-card {
    background: #222222;
    border: 1px solid #383838;
    border-radius: 16px;
    padding: 25px;
  }

  .summary-icon {
    font-size: 30px;
  }

  .summary-card h2 {
    color: white;
    font-size: 30px;
    margin-bottom: 0;
  }

  @media (max-width: 768px) {
    .hero {
      padding: 30px;
    }

    .summary-grid {
      grid-template-columns: 1fr;
    }
  }

  .ranking-section {
    margin-top: 50px;
  }

  .ranking-grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 16px;
  }

  .ranking-card {
    background: #222222;
    border: 1px solid #383838;
    border-radius: 12px;
    padding: 15px;
    transition: 0.25s;
  }

  .ranking-card:hover {
    transform: translateY(-6px);
    border-color: #e50914;
    color: white;
  }

  .ranking-poster {
    position: relative;
    height: 210px;
    background: linear-gradient(135deg, #50090e, #111);
    border-radius: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .rank {
    position: absolute;
    top: 0;
    left: 12px;
    font-size: 55px;
    font-weight: 900;
    color: #e50914;
  }

  .poster-icon {
    font-size: 50px;
  }

  .ranking-card h3 {
    font-size: 17px;
  }

  .ranking-card p {
    font-size: 13px;
  }

  .revenue {
    color: #ff4650;
  }

  @media (max-width: 768px) {
    .ranking-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .poster-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
  }

  .rank {
    z-index: 1;
    color: white;
    text-shadow: 3px 3px 8px black;
  }
</style>