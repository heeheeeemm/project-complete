<template>
  <section>
    <h1>영화 커뮤니티</h1>

    <p>전체 리뷰 : {{ posts.length }}개</p>

    <p v-if="posts.length === 0">
      아직 작성된 리뷰가 없습니다.
    </p>

    <div
      v-for="post in posts"
      :key="post.id"
      class="post-card"
    >
      <RouterLink
        :to="{
          name: 'PostDetail',
          params: { postId: post.id }
        }"
      >
        <h2>{{ post.title }}</h2>
      </RouterLink>

      <p>영화 : {{ post.itemTitle }}</p>
      <p>장르 : {{ post.genre }}</p>

      <p>{{ post.content.slice(0, 100) }}</p>

      <small>
        {{ new Date(post.createdAt).toLocaleString() }}
      </small>

      <p>댓글 {{ post.comments.length }}개</p>
    </div>
  </section>
</template>

<script setup>
  import { RouterLink } from 'vue-router'
  // App 이 내려 주는 게시글
  const props = defineProps({ 
    posts: { type: Array, required: true } 
    })
</script>

<style scoped>
  .post-card {
    border: 1px solid #ddd;
    border-radius: 12px;
    padding: 20px;
    margin-bottom: 16px;
  }

  .post-card h2 {
    margin-top: 0;
  }

  .post-card a {
    color: inherit;
    text-decoration: none;
  }

  .post-card a:hover {
    color: #e50914;
  }

  small {
    color: #888;
  }
</style>
