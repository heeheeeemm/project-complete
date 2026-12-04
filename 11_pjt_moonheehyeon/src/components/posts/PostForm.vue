<template>
  <form @submit.prevent="submitPost">
    <div>
      <label>제목</label>
      <input
        type="text"
        v-model="title"
        placeholder="리뷰 제목을 입력하세요"
        required
      >
    </div>

    <div>
      <label>내용</label>
      <textarea
        v-model="content"
        placeholder="영화를 보고 느낀 점을 작성하세요"
        rows="10"
        required
      ></textarea>
    </div>

    <div class="attachment">
      <label>📊 분석 차트 첨부</label>

      <p>영화 분석 페이지에서 저장한 차트를 첨부하세요.</p>

      <input
        type="file"
        accept="image/png,image/jpeg"
        @change="uploadImage"
      >

      <div v-if="chartImage" class="image-preview">
        <img
          :src="chartImage"
          alt="첨부 차트 미리보기"
        >

        <button
          type="button"
          @click="chartImage = ''"
        >
          이미지 삭제
        </button>
      </div>
    </div>

    <button type="submit">
      리뷰 등록
    </button>
  </form>
</template>

<script setup>
  import { ref } from 'vue'

  // 게시글 입력 폼. 입력값은 부모(PostWriteView)로, 저장은 App 이 한다.
  const emit = defineEmits(['submit'])


  const title = ref('')
  const content = ref('')
  const chartImage = ref('')

  const uploadImage = function (event) {
    const file = event.target.files[0]

    if (!file) return

    if (!['image/png', 'image/jpeg'].includes(file.type)) {
      alert('PNG 또는 JPG 이미지만 첨부할 수 있습니다.')
      event.target.value = ''
      return
    }

    if (file.size > 1024 * 1024) {
      alert('1MB 이하의 이미지만 첨부할 수 있습니다.')
      event.target.value = ''
      return
    }

    const reader = new FileReader()

    reader.onload = function () {
      chartImage.value = reader.result
    }

    reader.readAsDataURL(file)
  }

  const submitPost = function () {
    if (!title.value.trim() || !content.value.trim()) {
      alert('제목과 내용을 입력하세요.')
      return
    }

    emit('submit', {
      title: title.value.trim(),
      content: content.value.trim(),
      chartImage: chartImage.value
    })
  }


</script>

<style scoped>
  form {
    max-width: 800px;
    margin-top: 24px;
  }

  label {
    display: block;
    font-weight: bold;
    margin-bottom: 8px;
  }

  input,
  textarea {
    width: 100%;
    padding: 12px;
    margin-bottom: 20px;
    border: 1px solid #ccc;
    border-radius: 8px;
    box-sizing: border-box;
    font: inherit;
  }

  button {
    background: #e50914;
    color: white;
    border: none;
    border-radius: 8px;
    padding: 12px 24px;
    cursor: pointer;
  }

  .attachment {
    padding: 20px;
    margin-bottom: 24px;
    border: 1px dashed #555;
    border-radius: 12px;
    background: #222222;
  }

  .attachment p {
    font-size: 14px;
  }

  .image-preview {
    margin-top: 15px;
  }

  .image-preview img {
    display: block;
    max-width: 100%;
    border-radius: 8px;
    margin-bottom: 15px;
  }

</style>
