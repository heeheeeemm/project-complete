// GMS(OpenAI 호환) 호출 — vite.config.js의 /gms 프록시를 거쳐 요청한다.
import axios from 'axios'

export const GMS_MODEL = 'gpt-5-nano'

// GMS 에는 model, messages, response_format 만 보낸다.
export async function chat(messages, { json = false } = {}) {
  try {
    const { data } = await axios.post(
      '/gms/v1/chat/completions',
      {
        model: GMS_MODEL,
        messages,
        ...(json ? { response_format: { type: 'json_object' } } : {}),
      },
      { timeout: 120000 },
    )
    const text = data.choices?.[0]?.message?.content ?? ''
    return json ? JSON.parse(text) : text
  } catch (e) {
    // OpenAI 형식 오류는 error.message, GMS 자체 오류(키 비활성 등)는 message 에 담겨 온다
    const msg = e.response?.data?.error?.message ?? e.response?.data?.message ?? e.message
    throw new Error(`AI 요청 실패: ${msg}`)
  }
}
