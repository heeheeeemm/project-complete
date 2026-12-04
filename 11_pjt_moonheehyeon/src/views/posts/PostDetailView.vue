<template>
  <section>
    <p v-if="!post">
      게시글을 찾을 수 없습니다.

      <RouterLink :to="{ name: 'PostsList' }">
        목록으로
      </RouterLink>
    </p>

    <template v-else>
      <h1>{{ post.title }}</h1>

      <p>영화 : {{ post.itemTitle }}</p>
      <p>장르 : {{ post.genre }}</p>

      <small>
        {{ new Date(post.createdAt).toLocaleString() }}
      </small>

      <hr>

      <p style="white-space: pre-wrap;">
        {{ post.content }}
      </p>

      <!-- 첨부된 차트 이미지 -->
      <div v-if="post.chartImage" class="attached-chart">
        <h3>📊 첨부된 분석 차트</h3>

        <img
          :src="post.chartImage"
          alt="게시글에 첨부된 분석 차트"
        >
      </div>

      <hr>

      <h2>댓글 ({{ post.comments.length }})</h2>

      <p v-if="post.comments.length === 0">
        아직 댓글이 없습니다.
      </p>

      <div
        v-for="comment in post.comments"
        :key="comment.id"
        class="comment"
      >
        <p>{{ comment.content }}</p>

        <small>
          {{ new Date(comment.createdAt).toLocaleString() }}
        </small>

        <hr>
      </div>

      <CommentForm @submit="addComment" />

      <br>

      <RouterLink :to="{ name: 'PostsList' }">
        목록으로 돌아가기
      </RouterLink>
    </template>
  </section>
</template>

<script setup>
  import { computed } from 'vue'
  import { RouterLink, useRoute } from 'vue-router'
  import CommentForm from '@/components/comments/CommentForm.vue'

  // 상태는 props 로 받고, 댓글 작성은 emit 으로 App 에 알린다
  const props = defineProps({
    items: { type: Array, required: true },
    posts: { type: Array, required: true },
  })

  const emit = defineEmits(['add-comment'])
  const route = useRoute()

  const post = computed(() => {
    // TODO [F1112] props.posts 에서 주소의 :postId 에 해당하는 게시글을 찾아 반환한다.
    return props.posts.find(
      post => String(post.id) === route.params.postId
    )
  })

  const addComment = function (content) {
  if (!post.value) return

  emit('add-comment', {
    postId: post.value.id,
    content: content
  })
}

</script>

<style scoped>
  .attached-chart {
    padding: 24px;
    margin-top: 30px;
    background: #222222;
    border: 1px solid #383838;
    border-radius: 12px;
  }

  .attached-chart img {
    display: block;
    width: 100%;
    max-width: 900px;
    border-radius: 8px;
    margin: 20px auto;
  }
</style>
