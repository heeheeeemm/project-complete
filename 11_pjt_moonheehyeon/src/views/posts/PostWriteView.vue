<template>
  <section>
    <p v-if="!item">
      영화를 찾을 수 없습니다.

      <RouterLink :to="{ name: 'ItemsList' }">
        목록으로
      </RouterLink>
    </p>

    <template v-else>
      <h1>영화 리뷰 작성</h1>

      <h3>리뷰를 작성할 영화</h3>

      <ItemCard :item="item" />

      <PostForm @submit="createPost" />
    </template>
  </section>
</template>

<script setup>
  import { computed } from 'vue'
  import { RouterLink, useRoute, useRouter } from 'vue-router'
  import ItemCard from '@/components/items/ItemCard.vue'
  import PostForm from '@/components/posts/PostForm.vue'

  // 상태는 props 로 받고, 게시글 저장은 emit 으로 App 에 알린다
  const props = defineProps({
    items: { type: Array, required: true },
    posts: { type: Array, required: true },
  })
  const emit = defineEmits(['create-post'])
  const route = useRoute()
  const router = useRouter()

  const item = computed(() => {
    // TODO [F1110] props.items 에서 주소의 :itemId 에 해당하는 항목을 찾아 반환한다. (F1108 과 같은 방법)
    return props.items.find(
      movie => String(movie.id) === route.params.itemId
    )
  })
  const createPost = function (formData) {
  if (!item.value) return

    const post = {
      id: Date.now(),
      itemId: item.value.id,
      itemTitle: item.value.title,
      genre: item.value.genre,
      title: formData.title,
      content: formData.content,
      chartImage: formData.chartImage || '',
      createdAt: new Date().toISOString(),
      comments: []
    }

  emit('create-post', post)

  router.push({ name: 'PostsList' })
  }
</script>
