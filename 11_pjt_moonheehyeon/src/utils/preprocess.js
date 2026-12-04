// F1101 · F1102 — 데이터 구조 정의와 전처리
//
// TODO [F1101] 고른 데이터셋의 dataset/<데이터셋명>/README.md 를 보고 필드 역할을 정리한다. (README.md 에도 작성)
//   식별 : title
//   분류 : genre, platform    (분류 필드가 없으면 수치 필드를 구간으로 나눠 분류 기준을 직접 정한다)
//   시간 : release_year
//   지표 : rating, box_office_revenue_krw, number_of_reviews

// 한 줄 = JSON 객체 1개 → 객체 배열
export function parseJsonl(text) {
  const rows = []

  for (const line of text.split('\n')) {
    if (line.trim() === '') continue

    try {
      rows.push(JSON.parse(line)) 
    } catch (error) {
      console.warn('잘못된 데이터:', line)
    }
  }
  // TODO [F1102] JSONL 문자열을 객체 배열로 바꾼다. 빈 줄·형식이 깨진 줄이 있어도 나머지는 읽는다.
  return rows
}

// 원본 객체 배열 → 화면에서 쓸 항목 배열
export function preprocess(rows) {
  // TODO [F1102] 결측값·이상값·표기가 서로 다른 범주값을 정리하고, 항목마다 고유 id 를 붙여 반환한다.
  //   참고: 결측치 개수·비율, IQR 기준 이상치, 수치 필드 간 상관 관계로 데이터 상태를 점검한다.
  //   전처리 방식과 그 이유는 README.md 에 정리한다.
  return rows
    .filter(row => row && typeof row === 'object')
    .filter(row =>
      row.title &&
      row.rating != null &&
      row.rating >= 0 &&
      row.rating <= 5 &&
      row.box_office_revenue_krw != null &&
      row.box_office_revenue_krw >= 0 &&
      row.number_of_reviews != null &&
      row.number_of_reviews >= 0
    )
    .map((row, index) => ({
      ...row,
      id: index + 1,
      title: row.title.trim(),
      genre: row.genre?.trim() || '미분류',
      genres: (row.genre || '미분류')
        .split(',')
        .map(genre => genre.trim())
        .filter(Boolean),
      platform: row.platform?.trim() || '미분류'
    }))
}
