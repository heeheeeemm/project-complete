'use strict';
const categories = categoryRawData;
const authors = authorRawData;
const books = bookRawData;
const library = DateLogLibrary.createLibrary({ books, authors, categories });
const $ = id => document.getElementById(id);
const state = { tab: 'home', query: '', field: 'title', page: 1, modalBookId: null };
const tabs = ['home', 'create', 'favorites'];
const inputs = { title: $('title-input'), author: $('author-input'), category: $('category-input'), description: $('desc-input') };
let statusTimer;
let detailTrigger;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function notify(message) {
  clearTimeout(statusTimer);
  $('app-status').textContent = message;
  $('app-status').classList.add('visible');
  statusTimer = setTimeout(() => $('app-status').classList.remove('visible'), 3000);
}
function setCover(image, book) {
  image.alt = `${book.title} 표지`;
  image.onerror = () => { image.onerror = null; image.src = 'stack-of-books.png'; };
  image.src = book.cover || 'stack-of-books.png';
}
function setTab(tab, focus = true) {
  state.tab = tab;
  for (const name of tabs) {
    $(`${name}-container`).classList.toggle('d-none', name !== tab);
    $(`${name}-nav`).classList.toggle('active', name === tab);
    if (name === tab) $(`${name}-nav`).setAttribute('aria-current', 'page');
    else $(`${name}-nav`).removeAttribute('aria-current');
  }
  document.title = `${{ home: '함께 읽는 서재', create: '새 도서 등록', favorites: '함께 읽을 책' }[tab]} · DateLog`;
  render();
  if (focus) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const heading = $(`${tab}-heading`);
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
}
function createFavoriteButton(book) {
  const selected = library.isFavorite(book.id);
  const button = element('button', 'favorite-button');
  button.type = 'button';
  button.dataset.favoriteId = book.id;
  button.setAttribute('aria-pressed', String(selected));
  button.setAttribute('aria-label', `${book.title}: ${selected ? '함께 읽을 책에서 해제' : '함께 읽을 책에 추가'}`);
  const heart = element('span', 'heart', selected ? '♥' : '♡');
  heart.setAttribute('aria-hidden', 'true');
  button.append(heart, document.createTextNode(selected ? '담은 책' : '함께 읽기'));
  button.addEventListener('click', () => toggleFavorite(book.id));
  return button;
}
function createCard(book) {
  const column = element('div', 'col-12 col-sm-6 col-md-4 col-lg-3 book-column');
  column.dataset.bookId = book.id;
  const card = element('article', 'card book-card');
  const cover = element('button', 'cover-button');
  cover.type = 'button';
  cover.setAttribute('aria-label', `${book.title} 상세 정보 보기`);
  const image = element('img');
  image.width = 160; image.height = 208; image.loading = 'lazy';
  setCover(image, book);
  const hint = element('span', 'cover-hover', '이야기 펼치기 ↗');
  hint.setAttribute('aria-hidden', 'true');
  cover.append(image, hint);
  cover.addEventListener('click', () => openDetails(book, cover));
  const body = element('div', 'card-body');
  const title = element('h3', 'book-title');
  const titleButton = element('button', 'title-button', book.title);
  titleButton.type = 'button';
  titleButton.addEventListener('click', () => openDetails(book, titleButton));
  title.append(titleButton);
  const actions = element('div', 'book-actions');
  const details = element('button', 'details-button', '상세 보기 ↗');
  details.type = 'button';
  details.setAttribute('aria-label', `${book.title} 상세 보기`);
  details.addEventListener('click', () => openDetails(book, details));
  actions.append(details, createFavoriteButton(book));
  body.append(element('p', 'book-category', library.categoryName(book)), title,
    element('p', 'book-author', library.authorName(book)), element('p', 'book-description', book.description || '등록된 소개가 없어요.'), actions);
  card.append(cover, body); column.append(card);
  return column;
}
function renderBooks(container, list) {
  const fragment = document.createDocumentFragment();
  for (const book of list) fragment.append(createCard(book));
  container.replaceChildren(fragment);
}
function renderPagination(pageCount) {
  const list = $('paging-nav').querySelector('ul'); list.replaceChildren();
  $('paging-nav').hidden = Boolean(state.query) || pageCount <= 1;
  if ($('paging-nav').hidden) return;
  function addPage(label, number, disabled, current = false, accessibleLabel) {
    const item = element('li', `page-item${disabled ? ' disabled' : ''}${current ? ' active' : ''}`);
    const button = element('button', 'page-link', label);
    button.type = 'button'; button.disabled = disabled;
    button.setAttribute('aria-label', accessibleLabel || `${number}페이지`);
    if (current) button.setAttribute('aria-current', 'page');
    button.addEventListener('click', () => {
      state.page = number; renderHome();
      $('list-title').tabIndex = -1; $('list-title').focus({ preventScroll: true });
      $('list-heading').scrollIntoView({ block: 'start', behavior: 'instant' });
    });
    item.append(button); list.append(item);
  }
  addPage('←', state.page - 1, state.page === 1, false, '이전 페이지');
  for (let number = 1; number <= pageCount; number++) addPage(String(number), number, false, number === state.page);
  addPage('→', state.page + 1, state.page === pageCount, false, '다음 페이지');
}
function renderHome() {
  const filtered = library.search(state.field, state.query);
  const page = library.page(filtered, state.page); state.page = page.page;
  renderBooks($('book-list-row'), state.query ? filtered : page.items);
  $('library-total').textContent = `${books.length}권의 이야기`;
  $('result-count').textContent = state.query ? `검색 결과 ${filtered.length}권` : `전체 ${books.length}권 · ${page.page} / ${page.pageCount}`;
  $('list-title').textContent = state.query ? `‘${state.query}’ 검색 결과` : '오늘, 어떤 책을 펼칠까요?';
  $('search-empty').hidden = filtered.length > 0;
  renderPagination(page.pageCount);
}
function renderFavorites() {
  const favorites = library.favorites();
  renderBooks($('favorites-list-row'), favorites);
  $('favorites-empty').hidden = favorites.length > 0;
  $('favorites-result-count').textContent = `${favorites.length}권의 이야기`;
}
function render() {
  $('favorite-count').textContent = library.favorites().length;
  if (state.tab === 'home') renderHome();
  if (state.tab === 'favorites') renderFavorites();
}
function updateModalFavorite() {
  const selected = library.isFavorite(state.modalBookId);
  $('modal-favorite').textContent = selected ? '♥ 함께 읽을 책에서 해제' : '♡ 함께 읽기';
  $('modal-favorite').setAttribute('aria-pressed', String(selected));
}
function toggleFavorite(id) {
  const selected = library.toggleFavorite(id);
  const book = library.getBook(id);
  notify(selected ? `‘${book.title}’을 함께 읽을 책에 담았어요.` : `‘${book.title}’을 함께 읽을 책에서 해제했어요.`);
  $('favorite-count').textContent = library.favorites().length;
  if (state.tab === 'favorites') {
    if (selected) renderFavorites(); // 모달에서 해제한 책을 다시 담으면 카드도 복원.
    else if (library.favorites().length === 0) setTab('home');
    else {
      const removed = $('favorites-list-row').querySelector(`[data-book-id="${id}"]`);
      const next = removed?.nextElementSibling || removed?.previousElementSibling;
      removed?.remove();
      $('favorites-result-count').textContent = `${library.favorites().length}권의 이야기`;
      if (!$('book-details-modal').classList.contains('show')) next?.querySelector('.favorite-button').focus();
    }
  } else {
    document.querySelectorAll(`[data-favorite-id="${id}"]`).forEach(button => {
      const focused = document.activeElement === button;
      const replacement = createFavoriteButton(book); button.replaceWith(replacement);
      if (focused) replacement.focus();
    });
  }
  if (state.modalBookId !== null) updateModalFavorite();
}
function openDetails(book, trigger) {
  state.modalBookId = book.id; detailTrigger = trigger;
  $('modal-title').textContent = book.title;
  $('modal-author').textContent = `${library.authorName(book)} 지음`;
  $('modal-category').textContent = library.categoryName(book);
  $('modal-description').textContent = book.description || '등록된 소개가 없어요.';
  setCover($('modal-cover'), book); updateModalFavorite();
  if (!window.bootstrap) { notify('상세 보기 파일을 불러오지 못했어요. 인터넷 연결을 확인하고 새로고침해 주세요.'); return; }
  bootstrap.Modal.getOrCreateInstance($('book-details-modal')).show();
}
function resetSearch() {
  state.query = ''; state.field = 'title'; state.page = 1;
  $('search-input').value = ''; $('search-field').value = 'title'; $('search-clear').hidden = true;
  renderHome();
}
for (const tab of tabs) $(`${tab}-nav`).addEventListener('click', () => setTab(tab));
$('hero-favorites').addEventListener('click', () => setTab('favorites'));
$('favorites-browse').addEventListener('click', () => { resetSearch(); setTab('home'); });
$('create-cancel').addEventListener('click', () => setTab('home')); // 작성 중인 값은 다시 돌아와도 유지.
$('search-input').addEventListener('input', () => { $('search-clear').hidden = !$('search-input').value; });
$('search-input').addEventListener('keydown', event => { if (event.key === 'Enter' && event.isComposing) event.preventDefault(); });
$('search-form').addEventListener('submit', event => {
  event.preventDefault(); const query = $('search-input').value.trim();
  if (!query) { window.alert('검색어를 입력하세요.'); $('search-input').focus(); return; } // PDF F902 명시 문구.
  state.query = query; state.field = $('search-field').value; state.page = 1; renderHome();
});
for (const id of ['search-reset', 'empty-reset', 'search-clear']) $(id).addEventListener('click', () => { resetSearch(); $('search-input').focus(); });
function clearErrors() {
  $('create-book-errors').replaceChildren(); $('create-book-errors').hidden = true;
  for (const [key, input] of Object.entries(inputs)) { input.removeAttribute('aria-invalid'); $(`${key}-error`).textContent = ''; }
}
for (const [key, input] of Object.entries(inputs)) input.addEventListener('input', () => {
  if (input.value.trim()) { input.removeAttribute('aria-invalid'); $(`${key}-error`).textContent = ''; }
});
$('desc-input').addEventListener('input', () => { const input = $('desc-input'); input.style.height = 'auto'; input.style.height = `${Math.max(160, input.scrollHeight)}px`; });
$('create-form').addEventListener('keydown', event => { if (event.key === 'Enter' && event.isComposing) event.preventDefault(); });
$('create-form').addEventListener('submit', event => {
  event.preventDefault(); clearErrors();
  const values = Object.fromEntries(Object.entries(inputs).map(([key, input]) => [key, input.value])); values.cover = $('img-input').value;
  const result = library.add(values);
  if (!result.ok) {
    for (const [key, message] of Object.entries(result.errors)) {
      $('create-book-errors').append(element('li', '', message)); inputs[key].setAttribute('aria-invalid', 'true'); $(`${key}-error`).textContent = message;
    }
    $('create-book-errors').hidden = false; inputs[Object.keys(result.errors)[0]].focus(); return;
  }
  $('create-form').reset(); $('desc-input').style.height = ''; resetSearch(); setTab('home'); notify(`‘${result.book.title}’을 서재에 추가했어요.`);
});
$('modal-favorite').addEventListener('click', () => toggleFavorite(state.modalBookId));
$('book-details-modal').addEventListener('hidden.bs.modal', () => {
  state.modalBookId = null;
  if (detailTrigger?.isConnected && detailTrigger.getClientRects().length) detailTrigger.focus(); else $(`${state.tab}-nav`).focus();
});
for (const book of books.slice(0, 3)) {
  const image = element('img', 'hero-book'); image.width = 116; image.height = 175; setCover(image, book); $('hero-books').append(image);
}
setTab('home', false);
