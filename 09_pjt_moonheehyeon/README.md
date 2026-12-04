# 09-pjt — DateLog Library, 함께 읽는 서재

영화 한 편, 커피 한 잔, 그리고 책 한 권. 기존 DateLog 데이트 일정 프로젝트의 주제와 연결해, 함께 읽고 싶은 책을 발견하고 모으는 도서 관리 화면을 구현했습니다.

![서재 실행 화면](screenshots/F901-home.png)

## 실행 방법

압축을 풀고 `09-pjt` 폴더에서 다음 명령을 실행합니다.

```powershell
python -m http.server 5510 --bind 127.0.0.1
```

브라우저에서 http://127.0.0.1:5510 에 접속합니다. VS Code Live Server로 `index.html`을 열어도 됩니다. 별도 패키지 설치·API 키·백엔드가 필요하지 않습니다. Bootstrap 5.3.8 CDN을 사용하므로 인터넷 연결이 필요합니다.

외부 도서 표지가 없거나 로드에 실패하면 `stack-of-books.png`를 사용합니다. 추가 도서와 즐겨찾기는 메모리에서 관리하므로 **새로고침하면 초기화됩니다.** 등록 화면을 다른 탭과 왕복할 때는 작성 중인 입력이 유지됩니다.

## 주요 기능과 실행 결과

| 요구사항 | 구현 내용 | 실행 캡처 |
| --- | --- | --- |
| F901 도서 목록 | 제공 도서 100권을 Bootstrap 카드로 표시. 표지·제목·소개 및 작가·분류 표시. 화면 폭에 따라 1/2/3/4열. 표지 없으면 기본 이미지. | [목록](screenshots/F901-home.png), [모바일](screenshots/mobile-home.png) |
| F902 검색 | 제목·작가·분류 이름 부분 검색, 버튼·Enter 제출, 빈 검색 `검색어를 입력하세요.` alert, X·초기화, 결과 없음 안내. | [제목](screenshots/F902-title.png), [작가](screenshots/F902-author.png), [분류](screenshots/F902-category.png), [결과 없음](screenshots/F902-no-results.png) |
| F903 입력 탭 | Navbar Home/Create/Favorites 화면 전환, 활성 메뉴와 포커스 갱신. | [입력 탭](screenshots/F903-create.png) |
| F904 도서 추가 | 제목·작가·소개·분류 필수, 오류 목록 표시. 신규 작가·분류 추가 및 기존 항목 재사용. http로 시작하지 않는 이미지 URL은 빈 값으로 처리. 맨 앞 등록 후 Home 첫 페이지 복귀. | [입력 오류](screenshots/F904-errors.png), [작성](screenshots/F904-filled.png), [추가 결과](screenshots/F904-added.png) |
| F905 즐겨찾기 | 카드에서 등록·해제와 상태·개수 표시. Favorites에 담은 도서만 표시. 빈 목록 안내. 마지막 해제 시 Home 복귀. | [즐겨찾기](screenshots/F905-favorites.png), [빈 목록](screenshots/F905-empty.png) |
| F906 심화 상세 모달 | 선택 도서의 제목·작가·표지·전체 소개를 Bootstrap 모달로 표시. 닫기·배경·Escape 지원. 모달에서 즐겨찾기 가능. | [상세](screenshots/F906-details.png), [모바일 상세](screenshots/mobile-modal.png) |
| F907 심화 페이지 | 전체 목록만 12권 단위로 표시. 이전·다음·현재 페이지와 마지막 페이지 처리. 검색 및 Favorites는 해당 결과 전체 출력. | [2페이지](screenshots/F907-page-2.png), [마지막 페이지](screenshots/F907-last-page.png) |

모바일 입력 화면도 [별도 캡처](screenshots/mobile-create.png)로 포함했습니다. `screenshots/`에는 실제 실행 화면 17장이 있으며 등록 예시의 도서는 검증용 입력입니다.

## DateLog 주제 연결

DateLog의 이름과 붉은색 포인트를 이어받고 즐겨찾기를 ‘함께 읽을 책’으로 표현했습니다. 북카페 데이트 전에 같은 책을 선택한다는 맥락으로 연결했습니다. 이번 제출은 도서 DOM 과제의 독립 실행본이므로 기존 영화·장소·일정 서비스는 포함하지 않습니다. 제출본의 DateLog 링크는 같은 페이지 하단의 소개로 연결되며 기존 서비스 API를 호출하지 않습니다.

## 제출 파일 구성

```text
09-pjt/
  index.html           화면 구조·검색/등록 양식·Bootstrap 모달
  styles.css           공통 스타일·반응형 화면
  script.js            DOM 생성·이벤트·화면 상태·검증·알림
  library.js           검색·등록·작가/분류 ID·즐겨찾기·페이지 계산
  books.js             제공 도서 데이터
  authors.js           제공 작가 데이터
  categories.js        제공 분류 데이터
  stack-of-books.png   기본 표지
  .gitignore           불필요한 로컬 파일 제외
  README.md            기능·실행법·학습 내용·느낀 점·Git 운영 안내
  screenshots/         요구사항별 실제 실행 캡처 17장
```

## 학습 내용

1. `createElement`, `textContent`, `append`, `replaceChildren`를 사용해 DOM을 조작했습니다. 요소 생성 목적으로 `innerHTML`을 사용하지 않았고 사용자 입력을 HTML로 해석하지 않습니다.
2. 도서의 `authorId`·`categoryId`를 작가·분류 배열과 연결해 이름으로 검색했습니다. 새 항목은 기존 ID 최댓값보다 큰 값을 사용해 참조 관계를 보존했습니다.
3. 도서별 고유 ID와 Set으로 즐겨찾기를 관리해 같은 제목의 책도 독립적으로 선택할 수 있게 했습니다.
4. 현재 화면·검색 조건·페이지를 분리하고 공통 카드 생성 함수를 사용해 목록·검색·즐겨찾기의 표현을 일관되게 유지했습니다.
5. Bootstrap Grid/Card/Modal을 활용하고 키보드 포커스, 인라인 오류, 모바일 화면을 확인했습니다.
6. Favorites 모달에서 해제 후 재등록할 때 데이터 개수뿐 아니라 카드도 복원해야 한다는 문제를 발견하고 수정했습니다.

심화 모달·페이지 구현과 코드 검토에는 생성형 AI를 보조 도구로 활용했습니다. AI API를 호출하는 별도 도서 분석 기능을 구현한 것으로 표기하지 않습니다.

## 느낀 점

배열의 데이터와 화면에 보이는 목록을 함께 갱신하는 일이 DOM 프로젝트의 중요한 부분이었다. 작가와 분류를 ID로 연결하고 공통 카드 생성 함수를 사용하니 검색과 등록 결과를 일관되게 표현하기 쉬웠다. 즐겨찾기 모달에서 해제 후 재등록하는 조작처럼 기본 기능이 동작하더라도 순서에 따라 문제가 생길 수 있어 실제 브라우저 검증이 필요했다. 다음에는 데이터 수명과 화면 상태를 먼저 정리하고 구현하고 싶다.

## 검증 결과

원본 개발 작업에서 데이터 동작 테스트 12개, 실제 Chromium 주 브라우저 검증 35개가 통과했습니다. 별도로 320/640/820px 그리드, 가로 넘침, 키보드 select, IME 조합 이벤트, 모달 포커스와 마지막 즐겨찾기 해제를 확인했습니다. 이번 ZIP에는 PDF가 지정한 구현 소스·실행 캡처·README만 포함했으므로 개발용 테스트와 내부 검토 문서는 제외했습니다.

## Git 운영 및 제출 전 남은 작업 — NF901

다음은 팀이 검토하고 합의할 운영 지침입니다. 실제 수행하지 않은 협업이나 존재하지 않는 커밋을 완료한 것으로 기록하지 않았습니다.

- GitLab 프로젝트 이름은 `09-pjt`로 정합니다.
- 기능별 브랜치 예: `feature/book-list`, `feature/book-search`, `feature/book-create`, `feature/book-favorites`, `feature/book-details`. 이는 제안이며 실제 생성 이력이 아닙니다.
- 커밋은 `feat:`, `fix:`, `docs:`, `test:`로 목적을 밝히고 독립적으로 동작하는 기능 단위로 남깁니다.
- 병합 전 기본 브랜치를 반영하고 테스트·화면을 검토합니다. 충돌 발생 시 양쪽 수정 의도와 원인·해결 내용을 기록합니다.
- 종료 때 실제 사용한 브랜치의 용도와 지침 준수 여부를 정리하고 GitLab 커밋 내역의 실제 화면을 README에 추가합니다.

현재 작업에서는 상위 저장소와 다른 프로젝트에 영향을 주지 않도록 브랜치 생성·커밋·푸시를 수행하지 않았습니다. GitLab 주소·팀원·강사 정보가 제공되지 않아 **실제 팀 합의/분담 기록, 브랜치·커밋 증빙, GitLab 업로드, 담당 강사 Maintainer 설정은 미완료**입니다. 제출 전에 해당 내용을 보완해야 하며 이 ZIP 생성만으로 NF901이 완료되는 것은 아닙니다.
