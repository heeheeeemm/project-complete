<template>
  <div class="movie-card">

    <img
      :src="getGenreImage(item.genre)"
      :alt="item.genre + ' 대표 이미지'"
      class="movie-poster"
      loading="lazy"
    >

    <h3>{{ item.title }}</h3>

    <p>장르 : {{ item.genre }}</p>
    <p>개봉 연도 : {{ item.release_year }}년</p>
    <p>평점 : ⭐ {{ item.rating }}</p>
    <p>플랫폼 : {{ item.platform }}</p>
  </div>
</template>

<script setup>
  import { getGenreImage } from '@/utils/genreImages'
  // 항목 하나를 카드로 보여 준다. 목록(ItemsListView)과 게시글 작성(PostWriteView)에서 함께 쓴다.
  defineProps({ 
    item: { type: Object, required: true } 
    })
</script>

<style scoped>
  .movie-card {
    background: #222222;
    border: 1px solid #383838;
    border-radius: 14px;
    padding: 24px;
    height: 100%;
    transition: 0.25s;
    position: relative;
    overflow: hidden;
  }

  .movie-poster {
    width: 100%;
    height: 220px;
    object-fit: cover;
    border-radius: 8px;
    margin-bottom: 15px;
  }


  .movie-card:hover {
    border-color: #e50914;
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(229, 9, 20, 0.15);
  }

  h3 {
    color: white;
    margin-top: 0;
    font-size: 20px;
  }

  p {
    color: #b3b3b3;
    font-size: 14px;
    margin: 8px 0;
  }
</style>
