# 10-pjt | Django 비동기 요청과 응답

> AI 기반 도서 분석과 창작 지원 통합 솔루션 서비스 **ThRead**
> Django + Axios(AJAX)로 새로고침 없이 팔로우 · 좋아요 · 댓글 · 도서 필터링 · AI 도서 추천을 구현한 프로젝트입니다.

---

## 목차

1. [기술 스택](#1-기술-스택)
2. [실행 방법](#2-실행-방법)
3. [프로젝트 관리 (Git 활용)](#3-프로젝트-관리-git-활용)
4. [주요 기능 설명](#4-주요-기능-설명)
5. [AI 도서 추천 알고리즘 (심화)](#5-ai-도서-추천-알고리즘-심화)
6. [학습 내용](#6-학습-내용)
7. [느낀 점](#7-느낀-점)

---

## 1. 기술 스택

| 구분 | 내용 |
|---|---|
| Language | Python 3.11, JavaScript |
| Backend | Django 5.2 |
| Frontend | Bootstrap 5.3, Axios |
| AI | GMS 제공 OpenAI 호환 API (임베딩 `text-embedding-3-small`) |
| Tool | Visual Studio Code, Chrome, GitLab |

---

## 2. 실행 방법

```bash
# 1) 가상환경 생성 및 활성화 후 패키지 설치
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt

# 2) 환경변수 설정: 프로젝트 루트에 .env 파일 생성 (값은 각자 발급받은 키로 입력)
.env.sample 을 복사해 .env 파일로 생성

# 3) DB 생성 및 초기 데이터 로드 (categories를 먼저 로드)
python manage.py migrate
python manage.py loaddata categories.json books.json

# 4) AI 추천용 도서 임베딩 생성 (최초 1회, 이미 생성된 도서는 건너뜀)
python manage.py generate_embeddings

# 5) 서버 실행
python manage.py runserver
```

> `.env`, `db.sqlite3`, `media/`는 `.gitignore`에 포함되어 저장소에 올라가지 않습니다.
> 임베딩은 DB에 저장되므로 DB를 새로 만들었다면 4번을 다시 실행해야 추천이 동작합니다.

---

## 3. 프로젝트 관리 (Git 활용)

### 3-1. 브랜치 운영 원칙

Gitflow를 단순화해 적용했습니다.

- `main`은 제출 가능한 완성본만 둔다.
- `develop`은 기능을 통합하는 브랜치로, GitLab의 기본 브랜치로 설정한다.
- 기능 하나당 `feature/*` 브랜치를 `develop`에서 따서 작업한다.
- 기능이 끝나면 직접 merge하지 않고 **Merge Request**를 `develop`으로 올려 merge한다.
- Merge 시 브랜치 삭제와 Squash는 하지 않는다. 작업 흔적을 이력에 남기기 위해서다.

### 3-2. 브랜치 용도

| 브랜치 | 용도 |
|---|---|
| `main` | 최종 제출용 |
| `develop` | 기능 통합용 |
| `feature/follow` | F1001 유저 팔로우 |
| `feature/category-filter` | F1004 도서 카테고리 필터링 |
| `feature/like` | F1002 쓰레드 좋아요 |
| `feature/comment` | F1003 댓글 생성/삭제 |
| `feature/recommend` | F1005 AI 도서 추천 (심화) |
| `docs/readme` | README 작성 |

### 3-3. 커밋 메시지 원칙

`타입: 내용` 형식으로, 목적이 한눈에 보이게 작성했다.

| 타입 | 의미 |
|---|---|
| `feat` | 기능 추가 |
| `fix` | 버그 수정 |
| `style` | 화면/스타일 변경 |
| `docs` | 문서(README) |
| `chore` | 설정, 초기 세팅 |

커밋 시점은 view 구현, 템플릿(JS) 구현, 오류 수정처럼 **의미 있는 작업 단위가 끝날 때마다** 남겼다.

### 3-4. 운영 중 발생한 문제와 원인 분석

**문제:** F1004 Merge Request가 `develop`이 아니라 `main`으로 merge되었다.
**원인:** GitLab 프로젝트의 기본 브랜치가 `main`이어서, MR 생성 화면의 target branch가 자동으로 `main`으로 채워졌는데 이를 확인하지 않고 merge했다.
**해결:**
1. `develop`에 `origin/main`을 merge해 두 브랜치를 동기화했다.
2. GitLab의 기본 브랜치를 `develop`으로 변경했다.
3. 이후 MR을 만들 때마다 target branch를 확인했다.

**배운 점:** 브랜치 전략은 규칙을 정하는 것에 더해, 도구의 기본값이 규칙과 어긋나지 않게 설정하는 것도 중요하다.

### 3-5. GitLab 커밋 내역

![커밋 내역](./screenshots/gitlab_commits.png)
![브랜치 그래프](./screenshots/gitlab_graph.png)


---

## 4. 주요 기능 설명

모든 기능은 **Axios로 서버에 요청 → 서버는 `JsonResponse`로 응답 → JS가 필요한 DOM만 갱신**하는 같은 흐름으로 구현했다. 비로그인 요청은 AJAX에서 리다이렉트가 의미 없으므로 `login_required` 대신 `401` JSON으로 응답했다.

### F1001 유저 팔로우

- **URL:** `POST /accounts/<user_pk>/follow/`
- 프로필 페이지에서 팔로우/언팔로우 버튼과 팔로워·팔로잉 수를 출력한다.
- 이미 팔로우 중이면 `remove`, 아니면 `add`로 토글한다.
- 비로그인은 `401`, **자기 자신을 팔로우하는 요청은 `400`**으로 막고, 버튼도 본인 프로필에서는 보이지 않게 했다.
- 응답: `is_followed`, `followers_count`, `followings_count`

![팔로우 전](./screenshots/f1001_before.png)
![팔로우 후](./screenshots/f1001_after.png)

- 본인 프로필에서는 팔로우 버튼이 보이지 않는다.

![본인 프로필](./screenshots/f1001_self.png)


### F1002 쓰레드 좋아요

- **URL:** `POST /books/<book_pk>/thread/<thread_pk>/likes/`
- 쓰레드 상세 페이지에서 좋아요 버튼과 좋아요 수를 출력하고, 버튼 문구가 "좋아요" ↔ "좋아요 취소"로 바뀐다.
- 비로그인은 `401`로 응답한다.
- 응답: `is_liked`, `likes_count`

![좋아요 전](./screenshots/f1002_before.png)
![좋아요 후](./screenshots/f1002_after.png)

### F1003 댓글 생성 및 삭제

- **URL:** `POST /books/<book_pk>/comment/<thread_pk>/create/`, `POST /books/<book_pk>/comment/<comment_pk>/delete/`
- 댓글 작성 시 새로고침 없이 목록 끝에 댓글이 추가되고 입력창이 비워진다.
- 삭제 버튼은 **본인 댓글에만** 보이며, 서버에서도 작성자가 아니면 `403`으로 거부한다.
- 동적으로 추가된 댓글의 삭제 버튼도 동작하도록 **이벤트 위임**을 사용했다.
- 댓글이 모두 사라지면 "작성된 댓글이 없습니다." 안내를 다시 표시한다.

![댓글 작성 전](./screenshots/f1003_before.png)
![댓글 작성 후](./screenshots/f1003_after.png)

### F1004 도서 카테고리 필터링

- **URL:** `GET /books/`, `GET /books/filter-category/?category=<이름>`
- `index` view에서 첫 접속 시 전체 도서를 출력한다.
- 분류를 클릭하면 `preventDefault()`로 이동을 막고 Axios로 해당 분류 도서를 JSON으로 받아 목록만 교체한다. "전체"를 선택하면 전체 도서가 나온다.
- 로그인 여부와 관계없이 동작한다.
- 소개글 길이 제한은 서버에서 `Truncator`로 처리했다. 템플릿 필터는 JS 템플릿 문자열 안에서 동작하지 않기 때문이다.

![분류 선택 전](./screenshots/f1004_before.png)
![분류 선택 후](./screenshots/f1004_after.png)

### F1005 AI 도서 추천 (심화)

도서 상세 페이지에 임베딩 유사도 기반 추천 도서 3권을 출력한다. 알고리즘은 아래 5장에 설명했다.

![AI 도서 추천](./screenshots/f1005.png)

---

## 5. AI 도서 추천 알고리즘 (심화)

### 5-1. 아이디어

도서의 **내용 의미가 비슷하면 임베딩 벡터가 가깝다**는 점을 이용한다. 같은 카테고리만 묶는 방식과 달리, 카테고리가 달라도 주제나 분위기가 비슷한 도서를 찾을 수 있다.

### 5-2. 동작 과정

1. **임베딩 생성** (`python manage.py generate_embeddings`)
   - 도서별로 `제목 + 분류 + 저자 + 소개(앞 1000자)`를 하나의 텍스트로 만든다.
   - GMS의 임베딩 API(`text-embedding-3-small`)에 **20권씩 묶어서** 요청한다.
   - 결과 벡터를 `BookEmbedding` 모델(`Book`과 1:1, `JSONField`)에 저장한다.
   - 이미 임베딩이 있는 도서는 건너뛴다.
2. **유사도 계산** (`books/recommend.py`)
   - 상세 페이지 진입 시 현재 도서의 벡터와 나머지 도서 벡터의 **코사인 유사도**를 계산한다.
   - 유사도가 높은 순으로 정렬해 상위 3권을 추천한다.
3. **화면 출력**
   - 도서 상세 페이지의 "AI 기반 도서 추천" 영역에 표지를 출력하고, 클릭하면 해당 도서 상세로 이동한다.

### 5-3. 설계 판단

| 판단 | 이유 |
|---|---|
| 임베딩을 DB에 저장해 재사용 | 페이지를 열 때마다 API를 호출하면 크레딧이 낭비되고 느려진다. 상세 페이지에서는 API 호출이 없다. |
| 배치(20권) 호출 | 요청 횟수와 시간을 줄인다. |
| `Book`과 별도 모델로 분리 | fixture를 다시 `loaddata`해도 임베딩이 지워지지 않는다. |
| 임베딩 없는 도서는 빈 목록 반환 | 아직 생성 전이어도 페이지가 깨지지 않는다. |

### 5-4. 한계와 개선 아이디어

- 현재는 모든 도서와 비교하는 **전수 계산**이라 도서가 많아지면 느려진다. → NumPy 행렬 연산으로 한 번에 계산하거나 벡터 DB를 쓸 수 있다.
- 도서가 새로 추가될 때 `generate_embeddings`를 다시 실행해야 한다. → 도서 저장 시 자동 생성하는 방식을 고려할 수 있다.
- 사용자의 좋아요·팔로우·독서 이력을 함께 반영하면 개인화 추천으로 확장할 수 있다.

---

## 6. 학습 내용

- **AJAX와 JSON**: 서버가 HTML 대신 `JsonResponse`로 데이터를 돌려주고, 클라이언트가 그 데이터로 화면 일부만 갱신하는 구조를 이해했다.
- **Axios + CSRF**: POST 요청에는 `X-CSRFToken` 헤더가 필요하다는 점, 폼의 `csrfmiddlewaretoken` 값을 읽어 헤더에 넣는 방법을 익혔다.
- **`event.preventDefault()`**: 기본 동작을 막지 않으면 폼 제출·링크 이동으로 새로고침되어 AJAX가 무의미해진다. JS 오류가 나면 이 코드가 실행되지 않아 같은 증상이 나타난다는 것도 겪었다.
- **N:M 관계 (팔로우, 좋아요)**: `ManyToManyField`의 `add`, `remove`, `exists`, `count` 사용법과 `related_name`으로 역참조하는 방법을 정리했다.
- **N:1 관계 (쓰레드-댓글)**: `ForeignKey`와 `thread.comments.all()` 역참조를 사용했다.
- **이벤트 위임**: JS로 새로 만든 요소에는 기존 이벤트가 걸려 있지 않으므로, 부모 요소에 이벤트를 걸고 `event.target`으로 구분하는 방법을 익혔다.
- **서버 응답 설계**: 인증·권한 실패를 상태 코드(`401`, `403`, `400`)로 구분해 응답했다.
- **임베딩과 코사인 유사도**: 텍스트를 벡터로 바꿔 의미 유사도를 계산하는 흐름과, API 비용을 줄이기 위해 저장해 재사용하는 방법을 배웠다.
- **Git 협업 흐름**: 브랜치 분리, Merge Request, merge 커밋을 직접 운영하며 이력 관리 방법을 익혔다.
- **디버깅 경험**: 오타(`appendChild`)로 JS 전체가 멈춘 문제, 수정 후에도 이전 코드가 실행되어 서버를 재시작해야 했던 문제를 직접 겪고 해결했다.

### 생성형 AI 활용

구현 방향 설계, 오류 원인 탐색, 코드 초안 작성에 생성형 AI를 보조 수단으로 활용했다. 제공된 코드를 직접 실행하고 오류를 고치면서 동작 원리를 이해하는 데 중점을 두었다.

---

## 7. 느낀 점

이번 프로젝트에서 가장 크게 느낀 점은 "새로고침 없이 바뀐다"는 경험이 서버와 클라이언트의 역할 분리에서 나온다는 것이었다. 서버는 데이터만 JSON으로 주고, 화면을 어떻게 바꿀지는 JS가 맡는다는 구조를 팔로우, 좋아요, 댓글, 필터링에 반복 적용하면서 자연스럽게 익혔다.

오류를 고치는 과정에서 JS의 작은 오타 하나가 스크립트 전체를 멈추게 하고, 그 결과 폼이 일반 제출로 넘어가 JSON 화면이 그대로 보이는 현상을 직접 겪었다. 개발자도구의 Console과 Network 탭을 보는 습관이 중요하다는 것을 체감했다.

Git 브랜치와 MR 흐름을 지켜 보니 작업 단위가 또렷해졌다. MR의 target이 `main`으로 잘못 잡힌 일을 통해, 규칙을 정하는 것만큼 도구 설정을 규칙에 맞추는 일이 중요하다는 것도 배웠다.

심화 과제에서는 임베딩을 한 번만 계산해 저장하는 설계로 API 크레딧을 아끼면서 추천 기능을 구현할 수 있었다. 앞으로는 도서가 많아졌을 때의 성능과, 사용자 활동을 반영한 개인화 추천까지 확장해 보고 싶다.
