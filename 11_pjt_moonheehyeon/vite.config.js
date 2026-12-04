import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ mode, command }) => {
  const { GMS_KEY } = command === 'serve' ? loadEnv(mode, process.cwd(), 'GMS_') : {}

  return {
    plugins: [vue()],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    server: {
      // 개발 서버의 프록시에서만 GMS 키를 요청 헤더에 추가한다.
      proxy: {
        '/gms': {
          target: 'https://gms.ssafy.io',
          changeOrigin: true,
          configure(proxy) {
            proxy.on('proxyReq', (request) => {
              request.removeHeader('authorization')
              if (GMS_KEY) request.setHeader('Authorization', `Bearer ${GMS_KEY}`)
            })
          },
          rewrite: (path) => path.replace(/^\/gms/, '/gmsapi/api.openai.com'),
        },
      },
    },
  }
})
