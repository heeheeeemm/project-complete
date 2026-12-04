import math

from .models import BookEmbedding


def _cosine_similarity(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    norm_a = math.sqrt(sum(x * x for x in a))
    norm_b = math.sqrt(sum(y * y for y in b))
    if norm_a == 0 or norm_b == 0:
        return 0
    return dot / (norm_a * norm_b)


def get_similar_books(book, top_n=3):
    # 임베딩이 아직 없는 도서면 빈 목록 반환
    try:
        target = book.embedding.vector
    except BookEmbedding.DoesNotExist:
        return []

    scores = []
    for emb in BookEmbedding.objects.exclude(book=book).select_related('book'):
        scores.append((_cosine_similarity(target, emb.vector), emb.book))

    scores.sort(key=lambda x: x[0], reverse=True)
    return [b for _, b in scores[:top_n]]