<template>
  <NavBar />
  <main class="container">
    <LoadingSpinner v-if="status === 'loading'" message="데이터를 불러오는 중..." />
    <p v-else-if="status === 'error'">데이터를 불러오지 못했습니다: {{ error }}</p>
    <!--
      화면(View)에는 필요한 상태를 props 로 내려 주고, 바꾸는 일은 이벤트로 올려 받는다.
      View 는 받은 상태를 직접 고치지 않고 emit 으로 App 에 알린다.
    -->
    <RouterView v-else v-slot="{ Component, route }">
      <component
        :is="Component"
        v-bind="viewProps(route.name)"
        @create-post="createPost"
        @add-comment="addComment"
      />
    </RouterView>
  </main>
</template>

<script setup>
// 앱 전체가 함께 쓰는 상태(항목 데이터, 게시글)를 App 한 곳에서 관리한다.
import { onMounted, ref, shallowRef, watch } from 'vue'
import { RouterView } from 'vue-router'
import axios from 'axios'
import NavBar from '@/components/NavBar.vue'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import { parseJsonl, preprocess } from '@/utils/preprocess'

// ---------------------------------------------------------------- 항목 데이터
const items = shallowRef([]) // 약 10,000건은 바뀌지 않으므로 깊은 반응형이 필요 없다
const status = ref('idle') // idle | loading | ready | error
const error = ref('')

async function load() {
  status.value = 'loading'

  try {
    const response = await axios.get(
      `${import.meta.env.BASE_URL}data/movies_dramas.jsonl`,
      { responseType: 'text' }
    )

    const rows = parseJsonl(response.data)
    items.value = preprocess(rows)

    console.log('전체 영화 수:', items.value.length)
    console.log('첫 번째 영화:', items.value[0])

    status.value = 'ready'

  } catch (e) {
    error.value = e.message
    status.value = 'error'
  }
}
onMounted(load)

// ---------------------------------------------------------------- 게시글·댓글
// 백엔드가 없으므로 localStorage 에 저장해 새로고침 후에도 유지한다.
// 게시글 하나의 모양은 자유롭게 정한다. 예) { id, itemId, title, content, createdAt, comments: [] }
const STORAGE_KEY = '11-pjt.posts'
const posts = ref(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]'))
watch(posts, (v) => localStorage.setItem(STORAGE_KEY, JSON.stringify(v)), { deep: true })

function createPost(post) {
  // TODO [F1110] PostWriteView 가 보낸 게시글(post)을 posts 에 추가한다.
  posts.value.unshift(post)
}

function addComment({ postId, content }) {
  const post = posts.value.find(
  post => post.id === postId
  )
  // TODO [F1112] postId 게시글의 comments 에 댓글을 추가한다.
  if (post) {
    post.comments.push({
      id: Date.now(),
      content: content,
      createdAt: new Date().toISOString()
    })
  }
}

// ---------------------------------------------------------------- View 별로 내려 줄 props
// 화면이 선언하지 않은 값은 내려 주지 않는다. (선언하지 않은 props 는 HTML 속성으로 붙는다)
function viewProps(name) {
  if (name === 'ItemsList' || name === 'ItemDetail' || name === 'Insights') return { items: items.value }
  if (name === 'PostsList') return { posts: posts.value }
  return { items: items.value, posts: posts.value }
}
</script>
