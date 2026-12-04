// Chart.js 공통 설정 — 모든 차트 종류를 등록하고, 글꼴 등 기본값을 한 곳에서 정한다.
// 차트 컴포넌트에서 이 파일을 import 한 뒤 vue-chartjs 의 <Bar>, <Line>, <Pie> 등을 쓴다.
import { Chart, registerables } from 'chart.js'

Chart.register(...registerables)
Chart.defaults.font.family = 'system-ui, sans-serif'
Chart.defaults.color = '#b3b3b3'
Chart.defaults.borderColor = '#383838'

// 여러 차트가 같이 쓸 옵션(색상, 축 설정 등)이 생기면 여기에 함수나 상수로 만들어 재사용한다.
