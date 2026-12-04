/* 화면과 독립적인 도서 데이터 처리. 제공 배열의 ID 참조를 보존한다. */
(function (root) {
  'use strict';
  const text = value => String(value ?? '').trim().normalize('NFC');
  const nextId = items => items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
  function createLibrary({ books, authors, categories }) {
    const favoriteIds = new Set();
    books.forEach((book, index) => { book.id = index + 1; });
    const getBook = id => books.find(book => book.id === Number(id));
    const nameOf = (items, id) => items.find(item => item.id === id)?.name ?? '미상';
    function search(field, query) {
      const keyword = text(query).toLocaleLowerCase('ko-KR');
      return books.filter(book => {
        const value = field === 'author' ? nameOf(authors, book.authorId) : field === 'category' ? nameOf(categories, book.categoryId) : book.title;
        return text(value).toLocaleLowerCase('ko-KR').includes(keyword);
      });
    }
    function add(input) {
      const values = Object.fromEntries(['title', 'author', 'description', 'category', 'cover'].map(key => [key, text(input[key])]));
      const labels = { title: '제목을', author: '작가를', description: '소개를', category: '분류를' };
      const errors = {};
      for (const [key, label] of Object.entries(labels)) if (!values[key]) errors[key] = `${label} 입력해 주세요.`;
      if (Object.keys(errors).length) return { ok: false, errors };
      function resolve(items, name) {
        let item = items.find(candidate => text(candidate.name) === name);
        if (!item) { item = { id: nextId(items), name }; items.push(item); }
        return item.id;
      }
      const book = {
        id: nextId(books), title: values.title, description: values.description,
        authorId: resolve(authors, values.author), categoryId: resolve(categories, values.category),
        cover: /^http/i.test(values.cover) ? values.cover : '',
      };
      books.unshift(book);
      return { ok: true, book };
    }
    function toggleFavorite(id) {
      id = Number(id);
      if (!getBook(id)) return false;
      if (favoriteIds.has(id)) favoriteIds.delete(id); else favoriteIds.add(id);
      return favoriteIds.has(id);
    }
    function page(items, number = 1, size = 12) {
      const pageCount = Math.max(1, Math.ceil(items.length / size));
      const current = Math.min(pageCount, Math.max(1, Math.trunc(Number(number)) || 1));
      return { items: items.slice((current - 1) * size, current * size), page: current, pageCount, total: items.length };
    }
    return { search, add, toggleFavorite, getBook, page,
      favorites: () => books.filter(book => favoriteIds.has(book.id)),
      isFavorite: id => favoriteIds.has(Number(id)),
      authorName: book => nameOf(authors, book.authorId), categoryName: book => nameOf(categories, book.categoryId) };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { createLibrary };
  else root.DateLogLibrary = { createLibrary };
})(typeof globalThis !== 'undefined' ? globalThis : this);
