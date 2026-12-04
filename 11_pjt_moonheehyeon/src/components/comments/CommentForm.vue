<template>
  <form @submit.prevent="submitComment">
    <input
      v-model="content"
      placeholder="댓글을 입력하세요"
      required
    >

    <button type="submit">
      댓글 등록
    </button>
  </form>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['submit'])

const content = ref('')

const submitComment = function () {
  if (!content.value.trim()) return

  emit('submit', content.value.trim())

  content.value = ''
}
</script>

<style scoped>
form {
  display: flex;
  gap: 10px;
}

input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

button {
  padding: 10px 16px;
  background: #e50914;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
</style>