# Machine Translation & mdBook

[![Publish](https://github.com/partrita/machine-translation/actions/workflows/publish.yml/badge.svg)](https://github.com/partrita/machine-translation/actions/workflows/publish.yml)
[![License](https://img.shields.io/github/license/partrita/machine-translation.svg)](https://github.com/partrita/machine-translation/blob/main/LICENSE)
[![Live demo](https://img.shields.io/badge/live%20demo-visit-2ea44f)](https://partrita.github.io/machine-translation/)

이 저장소는 문서를 번역하고 정리하여 [mdBook](https://rust-lang.github.io/mdBook/) 기반의 전자책(Web Book) 형태로 빌드 및 호스팅하기 위한 프로젝트입니다. 2026년 12월 Quarto에서 mdBook으로 마이그레이션했습니다.

---

## mdBook 작동 방식

1. **설정 (`book.toml`)**: 책 제목·작가·언어와 빌드/출력 옵션(수식용 MathJax, 검색 인덱스 등)을 정의합니다.
2. **목차 (`mybook/SUMMARY.md`)**: 파트와 챕터 순서를 정의합니다. 파트 제목은 `# 제목` 헤딩으로, 챕터는 링크 목록으로 작성합니다.
3. **콘텐츠 (`mybook/**/*.md`)**: 장별로 하나의 큰 마크다운 파일을 작성합니다. 이미지와 데이터는 기존 경로를 그대로 사용합니다.
4. **렌더링 & 배포**: `mdbook build`로 `book/`에 정적 사이트를 만들고, GitHub Actions가 이를 `gh-pages`에 게시합니다.

> 참고: 원문의 Quarto 전용 문법은 단순한 마크다운으로 변환했습니다. callout은 굵은 라벨 인용문으로, 상호 참조는 "그림 N"/"표 N"/섹션 제목 텍스트로, 탭셋은 일반 소제목으로 바뀌었습니다. 수식(MathJax), 각주, 원시 HTML은 그대로 유지됩니다.

---

## 프로젝트 구조

```text
├── .github/
│   └── workflows/
│       └── publish.yml    # GitHub Pages 자동 빌드 및 배포 워크플로
├── book.toml              # mdBook 설정 (책 루트)
├── mybook/                # mdBook 소스 루트 (book.toml의 src)
│   ├── SUMMARY.md         # 목차
│   ├── index.md           # 책의 랜딩/소개 페이지
│   └── <chapter_dirs>/    # 각 장/주제별 콘텐츠 소스 디렉토리
└── README.md
```

---

## 사용법

### 필수 조건

- [mdBook](https://rust-lang.github.io/mdBook/guide/installation.html) 0.5.4 이상 (`cargo install mdbook --locked` 또는 [`peaceiris/actions-mdbook`](https://github.com/peaceiris/actions-mdbook)가 제공하는 프리빌트 바이너리)

### 로컬 개발 및 미리보기

```bash
# 실시간 미리보기 (변경 시 자동 재빌드, http://localhost:3000)
mdbook serve

# 정적 빌드 (결과물: book/)
time mdbook build
```

전체 빌드는 이 책 기준 약 4~13초입니다.

### 콘텐츠 추가

1. `mybook/<topic>/index.md`에 챕터를 작성합니다.
2. `mybook/SUMMARY.md`에 해당 챕터 링크를 추가합니다.
3. `mdbook build`로 빌드가 통과하는지 확인합니다.

---

## 자동 배포

`main` 브랜치에 푸시하면 `.github/workflows/publish.yml`이 `peaceiris/actions-mdbook`으로 mdBook을 설치하고 `mdbook build` 후 `book/`을 기존 `gh-pages` 브랜치에 게시합니다. 사이트 주소는 `https://partrita.github.io/machine-translation/`으로 유지됩니다.
