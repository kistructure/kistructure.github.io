# 홈페이지 수정 방법 (개발 지식 없이)

이 홈페이지는 **GitHub Pages + Jekyll**로 만들어졌습니다. 대부분의 내용은 `_data/` 폴더의
텍스트 파일(YAML)만 고치면 자동으로 반영됩니다. 수정 후 1~2분 뒤 https://kistructure.github.io 에 반영됩니다.

## 가장 쉬운 방법: Pages CMS (화면에서 편집)
1. https://app.pagescms.org 에 접속해 **Sign in with GitHub**로 로그인합니다.
2. 처음 한 번은 Pages CMS GitHub 앱을 `kistructure` 조직에 설치(허용)하라는 안내가 나옵니다. `kistructure.github.io` 저장소를 허용하세요.
3. 저장소 `kistructure/kistructure.github.io` → 브랜치 `main` 을 고릅니다.
4. 왼쪽 메뉴에서 Members, Publications, News, Gallery 등을 골라 입력칸을 채우고 **Save** 를 누르면 1~2분 뒤 사이트에 반영됩니다.
   사진은 각 사진 칸에서 바로 업로드할 수 있습니다.

## GitHub 웹에서 바로 고치는 법
1. https://github.com/kistructure/kistructure.github.io 에서 고칠 파일을 엽니다.
2. 오른쪽 위 연필 아이콘(✏️ Edit)을 누릅니다.
3. 내용을 고친 뒤 **Commit changes** 버튼을 누르면 끝입니다.

사진은 해당 폴더(예: `assets/img/members/`)로 이동한 뒤 **Add file → Upload files**로 올립니다.

## 무엇을 어디서 고치나요?

| 바꾸고 싶은 것 | 파일 |
|---|---|
| 연구실 주소, 이메일, 전화, 소속, KIST 로고 | `_config.yml` |
| 상단 메뉴 | `_data/navigation.yml` |
| 메인 배너 슬라이드 사진 | `_data/hero.yml` + 사진은 `assets/img/hero/` |
| 연구 분야 (Research Topics, 메인 화면) | `_data/research.yml` |
| 구성원 (PI / Engineer / Post-doc / Students / Interns / Alumni) | `_data/members.yml` + 사진은 `assets/img/members/` |
| 논문 (4개 카테고리) | `_data/publications.yml` |
| 뉴스 | `_data/news.yml` |
| 갤러리 | `_data/gallery.yml` + 사진은 `assets/img/gallery/` |
| 장비 / 소프트웨어 | `_data/facilities.yml` + 사진은 `assets/img/facilities/` |
| 연구실 소개 글 | `about/index.md` |
| 모집 안내 / Contact | `contact.md` |
| 색상, 디자인 | `assets/css/main.css` (맨 위 색상 변수) |

## YAML 작성 시 주의할 점
- 들여쓰기는 **스페이스**로, 위아래 항목과 칸을 맞춰야 합니다 (탭 금지).
- `:` 나 `[ ]` 가 들어가는 문장은 큰따옴표 `"..."`로 감싸세요.
- 새 항목은 기존 `- name:` (또는 `- title:`, `- authors:`) 블록을 통째로 복사해서 붙여넣으면 가장 안전합니다.
- 저장 후 사이트가 안 바뀌면 저장소의 **Actions** 탭에서 빨간 ❌ 표시가 있는지 보세요. 대부분 들여쓰기 문제입니다.

## KIST 로고 넣기
1. `assets/img/` 폴더에 로고 파일(예: `kist-logo.png`, 배경 투명 PNG 권장)을 업로드합니다.
2. `_config.yml`의 `org_logo: ""` 를 `org_logo: "/assets/img/kist-logo.png"` 로 바꿉니다.
3. 헤더 오른쪽 위에 로고가 표시됩니다. 푸터 로고는 `_config.yml`의 `footer_logos` 목록에서 추가/삭제합니다.

## 색상 (KIST CI 전용색상)
- KIST RED `#E44126` — 강조색 (버튼, 메뉴 선택, 포인트 선)
- KIST DARK GRAY `#6D6E67` — 배경/보조색
- KIST GRAY `#ABADB0` — 보조색
