// 여러 화면과 차트에서 함께 쓰는 포맷 (분류별 색상 등 공통 설정도 여기에 둔다)

const nf = new Intl.NumberFormat('ko-KR')
export const fmtNumber = (n) => nf.format(n)
export const fmtDate = (iso) => new Date(iso).toLocaleString('ko-KR')
