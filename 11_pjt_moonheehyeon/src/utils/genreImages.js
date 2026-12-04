const genreImages = {
  'SF': 'sf.jpg',
  '액션': 'action.jpg',
  '로맨스': 'romance.jpg',
  '호러': 'horror.jpg',
  '미스터리': 'mystery.jpg',
  '드라마': 'drama.jpg',
  '역사': 'history.jpg',
  '시대극': 'history.jpg',
  '애니메이션': 'animation.jpg'
}

export function getGenreImage(genre) {
  const genres = (genre || '').split(',')
    .map(g => g.trim())

  const matched = genres.find(g => genreImages[g])

  const filename = genreImages[matched] || 'default.jpg'

  return `${import.meta.env.BASE_URL}images/${filename}`
}