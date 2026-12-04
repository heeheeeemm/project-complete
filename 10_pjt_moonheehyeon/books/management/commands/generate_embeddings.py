import os

from django.core.management.base import BaseCommand
from dotenv import load_dotenv
from openai import OpenAI

from books.models import Book, BookEmbedding

BATCH_SIZE = 20


def build_text(book):
    # 임베딩할 텍스트: 제목 + 분류 + 저자 + 소개(앞부분)
    return (
        f"제목: {book.title}\n"
        f"분류: {book.category.name}\n"
        f"저자: {book.author}\n"
        f"소개: {book.description[:1000]}"
    )


class Command(BaseCommand):
    help = '임베딩이 없는 도서의 임베딩을 생성해서 저장합니다.'

    def handle(self, *args, **options):
        load_dotenv()
        client = OpenAI(base_url=os.getenv('GMS_URL'), api_key=os.getenv('GMS_KEY'))

        # 이미 임베딩이 있는 도서는 건너뛰어서 크레딧 낭비 방지
        books = list(Book.objects.select_related('category').filter(embedding__isnull=True))
        self.stdout.write(f'임베딩 생성 대상: {len(books)}권')

        for i in range(0, len(books), BATCH_SIZE):
            batch = books[i:i + BATCH_SIZE]
            response = client.embeddings.create(
                model='text-embedding-3-small',
                input=[build_text(book) for book in batch],
            )
            for book, item in zip(batch, response.data):
                BookEmbedding.objects.create(book=book, vector=item.embedding)
            self.stdout.write(f'{min(i + BATCH_SIZE, len(books))}/{len(books)} 완료')

        self.stdout.write(self.style.SUCCESS('임베딩 생성 완료'))