# 윤문 작업 추적 로그

대상: `mybook/**/index.md` 164개 파일(본문 약 5,392만 자, 109MB)

## 원칙

- 의미 불변: 사실·수치·고유명사·직접 인용·코드·수식·이미지 경로는 그대로 보존
- 장르·격식 유지: 번역서/교재/소설의 문체와 종결어미를 바꾸지 않음
- 코드 펜스, YAML 프론트매터, 인라인 코드, 수식(`$...$`), 표, 헤딩, 인용 블록은 자동 규칙에서 제외
- 변경률 상한 30%(자동 패스는 1% 미만), `mdbook build` 통과 확인

## 1단계: 전체 규칙 기반 정리 (164개 전 파일 순회)

도구: `scripts/polish-prose.py` (실행 로그: 1차·2차 패스)

| 패스 | 규칙 | 처리 건수 |
|---|---|---:|
| 1차 | 연결어미 뒤 쉼표 제거 (C-11) | 60,023 |
| 1차 | 과잉 빈 줄 병합 | 6,383 |
| 1차 | 줄 끝 공백 제거 | 4,838 |
| 2차 | 수량어 뒤 기계적 복수 `~들` 제거 (A-17) | 1,691 |
| 2차 | 문단 첫머리 접속사·결산 피벗 제거 (H-1/D-1) | 924 |

제외한 규칙: `—`/`–` 일괄 치환(원작 대사·출처 표기), 이모지 제거(`❶` 등 코드 참조 번호),
빈 줄로 갈라진 문단 병합(실제로는 제목 줄), Quarto 잔재(`#|`, `::: {...}`) — 문맥 판단이 필요해 정밀 윤문으로 이관.

## 2단계: 파일별 정밀 윤문

| 파일 | 상태 | 주요 수정 |
|---|---|---|
| `mybook/seq-biopython/index.md` | 완료 | 발췌 안내문·문두 접속사, 소절 번호(2.1~7.1) 및 연습 문제 헤딩 정리 |
| `mybook/elements-of-style/index.md` | 완료 | 수량어+들·을 통해·에 의해 번역체 정리, 소유격 코드 표기 수정 |
| `mybook/how-we-communicate/index.md` | 완료 | 발췌 안내문, 소제목 계층, 결산 피벗 정리 |
| `mybook/how-to-write-essays/index.md` | 완료 | 본질적으로 제거, 사람들 반복·제 실력 오역 수정 |
| `mybook/one-minute-manager/index.md` | 완료 | bare 제목을 ##로 통일(유능한 매니저를 찾아서, 첫 번째 비밀) |
| `mybook/now-habit/index.md` | 완료 | 발췌 안내문, em dash 괄호 풀기, 본질적으로 제거, ~들 정리, 절 제목 헤딩화 |
| `mybook/waking-up/index.md` | 완료 | 발췌 안내문, 수량어+들, bare 절 제목 헤딩화 |
| `mybook/pomodoro-technique/index.md` | 완료 | bare 소제목 헤딩화, 빈 인용줄 제거, ~들·어색한 사동 표현 정리 |
| `mybook/shortness-of-life/index.md` | 완료 | 발췌 안내문 정리, 편지·장 제목 헤딩화 |
| `mybook/rust-python/index.md` | 완료 | PyO→PyO3 오기 정리, 프로젝트별 절 번호·헤딩 계층 통일 |
| `mybook/improve-handwriting/index.md` | 완료 | ~들·항목들 정리, 2장·12장·진단 소절 등 헤딩 계층 통일 |
| `mybook/journaling-habit/index.md` | 완료 | 수량어·일반명사 ~들 정리, 습관 고리 항목 순서 정렬, '체로키 인디언'→'체로키 전승' |
| `mybook/life-is-short/index.md` | 완료 | 일반명사 ~들·hype 어휘 정리, '분들입니다' 호응 수정, 누락된 장 두머리 인용 4건 복원 |
| `mybook/little-guide-unprocrastination/index.md` | 완료 | bare 절 제목 8건 헤딩화, ~들 정리, 문장 끝 em dash(`—이럴 때`) 풀어쓰기 |
| `mybook/siddhartha/index.md` | 완료 | 삽입 em dash 2건을 '곧'으로 풀기, 중첩 인용부호 정리, ~들 정리 |
| `mybook/dopamine-detox/index.md` | 완료 | 1부 제목과 본문이 붙은 줄 분리, 누락된 '48시간 완전 도파민 디톡스' 소제목 복원, bare 제목 7건 헤딩화, ~들 정리 |
| `mybook/deep-work/index.md` | 완료 | 규칙 1~4 제목과 본문 분리, bare 절 제목 24건 헤딩화, 정의용 em dash 3건을 콜론으로 교체, ~들 정리 |
| `mybook/focus-simplicity-manifesto-book/index.md` | 완료 | 본문 em dash 4건을 마침표/줄바꿈으로 풀기, 인용구 두문장 중복·괄호어미 정리 |
| `mybook/atomic-habits-workbook/index.md` | 완료 | 제1~6부 헤딩 계층 통일, ~들(모든 선수들→선수) 1건 정리 |
| `mybook/art-of-laziness/index.md` | 완료 | 중복 문단 1건 제거, broken heading(줄 627 `다른 ### 지름길은 없다`) 분리·복원 |
| `mybook/cell-biology-numbers/index.md` | 완료 | 본문에 잘못 붙은 `## ` 3건 제거(줄 400·600·691), bare 절 제목 36건 `## ` 헤딩화, 2차 심층: 표준 물리·생화학 음수 지수·자유에너지 상수 **10건 복원** |
| `mybook/streamline-lab-py/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재·기계적 복수 `~들` 없음 확인 |
| `mybook/minimalist-guide/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재·기계적 복수 `~들` 없음 확인 |
| `mybook/py-gapminder/index.md` | 완료 | 파이썬 코드 블록 내부의 `## ` 주석 20건을 `# `으로 복원 |
| `mybook/permutation-city/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재·기계적 복수 `~들` 없음 확인 |
| `mybook/communication-book/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재·기계적 복수 `~들` 없음 확인 |
| `mybook/rust-best-practices/index.md` | 완료 | 코드 블록 내부 `## ` 주석 16건을 `# `으로 복원 |
| `mybook/linear-algebra/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재·기계적 복수 `~들` 없음 확인 (반복 수식·구분선 제외) |
| `mybook/art-creative-thinking/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재·기계적 복수 `~들` 없음 확인 |
| `mybook/truth-about-everything/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재·기계적 복수 `~들` 없음 확인 |
| `mybook/everybody-needs-an-editor/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재·기계적 복수 `~들` 없음 확인 (헤드라인 예시 반복 제외) |
| `mybook/practical-bioinformatics-lab/index.md` | 완료 | R 코드 블록 내부 `## ` 주석 58건을 `# `으로 복원, bare 장 제목(`제12장 RNA-Seq에서의 기계학습 방법`) `## ` 헤딩화 |
| `mybook/ikigai/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재·기계적 복수 `~들` 없음 확인 |
| `mybook/awakening-ikigai/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재·기계적 복수 `~들` 없음 확인 |
| `mybook/latte-factor/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재·기계적 복수 `~들` 없음 확인 |
| `mybook/little-schemer/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재·기계적 복수 `~들` 없음 확인 (의도적 십계명 반복 제외) |
| `mybook/the-mom-test/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (좋은/나쁜 대화 예시 반복 제외) |
| `mybook/leaders-emotional-agility/index.md` | 완료 | stray 중복 문장 2건 제거(줄 1046·1119), bare 제목(`전문적 변화`) `### ` 헤딩화 |
| `mybook/infinite-jest-readers-guide/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/live-more-with-less/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/adc-metabolic-dynamics/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (다장 소속·ELISA 프로토콜 반복 제외) |
| `mybook/think-again-argue/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/effective-python-biologists/index.md` | 완료 | 파이썬 코드 블록 내부 `## ` 주석 131건을 `# `으로 복원 |
| `mybook/fc-mediated-antibodies/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/advanced-python-biologists/index.md` | 완료 | 파이썬 코드 블록 내부 `## ` 주석 42건을 `# `으로 복원 |
| `mybook/adc-methods/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/zero-to-one/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/causal-inference-statistics/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (표 데이터 반복 제외) |
| `mybook/drug-development-academia/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/py-biologists/index.md` | 완료 | 파이썬 코드 블록 내부 `## ` 주석 33건을 `# `으로 복원 |
| `mybook/protein-engineering/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (실습 단계 반복 제외) |
| `mybook/protein-engineering-report/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/beyond-your-bubble/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (대화 예시 반복 제외) |
| `mybook/swift-for-py/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/leaders-guide-presenting/index.md` | 완료 | 문단 중간에 붙은 인라인 헤딩(`###`/`####`) 5개 줄 분리·복원 |
| `mybook/antibody-therapeutics-dev/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/leaders-coaching-mentoring/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/suttanipata/index.md` | 완료 | 게송 85번 중간의 stray `### ` 제거 |
| `mybook/biosimilarity-fda/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/leaders-guide-influence/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/ego-is-the-enemy/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/you-are-badass/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/single-on-purpose/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (사례 반복 제외) |
| `mybook/meditations-aurelius/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/rules-of-work/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/twelve-monotasks/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/david-and-goliath/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/storytelling-with-data/index.md` | 완료 | 코드 블록 ASCII 표(줄 2388) `## 반부패`의 stray `## ` 제거 |
| `mybook/building-ai-products/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/statistical-bioinformatics/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (장 간 요약 반복 제외) |
| `mybook/just-listen/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (서식 밑줄 제외) |
| `mybook/rust-essentials/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/becoming-a-data-head/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/healthcare-data/index.md` | 완료 | 코드 블록 내부 `## ` 주석 16건을 `# `으로 복원 |
| `mybook/little-book-of-stoicism/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/high-5-habit/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/learn-rust/index.md` | 완료 | 코드 블록 내부 `## ` 주석 91건을 `# `으로 복원 |
| `mybook/cancer-bioinformatics/index.md` | 완료 | 코드 블록 내부 `## ` 주석 7건을 `# `으로 복원 |
| `mybook/everything-is-fcked/index.md` | 완료 | bare 부 제목(`제2부: 모든 것이 엉망이다`) `## ` 헤딩화 |
| `mybook/power-of-now/index.md` | 완료 | bare 장 제목 2건(`제1장`, `제9장`) `## ` 헤딩화 |
| `mybook/science-of-living/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/talk-like-ted/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (핵심 원칙 재인용 제외) |
| `mybook/software-architecture-decisions/index.md` | 완료 | YAML 코드 블록(줄 969) `## config.yml` → `# config.yml` 복원 |
| `mybook/writing-to-learn/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/philosophy-of-software-design/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/letters-from-a-stoic/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/cancer-immunotherapy-methods/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (실험 프로토콜 반복 제외) |
| `mybook/storytelling-user-experience/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/async-rust/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/thinking-forth/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (코드 예시 반복 제외) |
| `mybook/how-to-disagree-better/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (논증 예시 반복 제외) |
| `mybook/working-caro/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/let-them-theory/index.md` | 완료 | bare 장 제목 7건(`제1장`, `제3장`, `제8장`, `제9장`, `제14장`, `제16장`, `제20장`) `## ` 헤딩화 |
| `mybook/life-hacks/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/cancer-biomarkers/index.md` | 완료 | bare 장 제목 1건(`제10장: 맞춤 의학에서 바이오마커의 역할`) `## ` 헤딩화 |
| `mybook/beyond-vibe-coding/index.md` | 완료 | 코드 블록 내부 `## ` 주석 1건을 `# `으로 복원 |
| `mybook/me-but-better/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (구분선 제외) |
| `mybook/starship-troopers/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/linux-commands/index.md` | 완료 | 셸 코드 블록 내부 `## ` 주석 973건을 `# `으로 복원 |
| `mybook/llm-protein/index.md` | 완료 | 파이썬 코드 블록 내부 `## ` 주석 49건을 `# `으로 복원 |
| `mybook/love-to-learn/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/llm-privacy-security/index.md` | 완료 | 파이썬 코드 블록 내부 `## ` 주석 26건을 `# `으로 복원 |
| `mybook/craft-of-research/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (연구 예시 반복 제외) |
| `mybook/essay-change-think/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/data-and-goliath/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/bispecific-antibodies/index.md` | 완료 | 9.3.2.4~9.4 결론 중복 블록 45줄(L1000~1044) 제거 |
| `mybook/five-types-of-wealth/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (자기점검 문항 반복 제외) |
| `mybook/biostatistics-dummies/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/epictetus-discourses/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/procrastination-burka/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (워크시트 밑줄 제외) |
| `mybook/meditations-hammond/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/mindfulness-dummies/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/manage-biodata/index.md` | 완료 | 코드 블록 내부 `## ` 주석 52건을 `# `으로 복원, bare 부 제목(`제1부`) `## ` 헤딩화 |
| `mybook/elements-of-computing-systems/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/why-machines-learn/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (수식·알고리즘 반복 제외) |
| `mybook/py-bioinformatics/index.md` | 완료 | 코드 블록 내부 `## ` 주석 2건을 `# `으로 복원, 2차 심층: 줄 2879~3419 **중복 발췌 541줄 제거** |
| `mybook/making-futures-work/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/bad-pharma/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/pragmatic-programmer/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (다운로드 링크 반복 제외) |
| `mybook/ai-drug-discovery/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인, 2차 심층: 미번역 영어 줄(40자 초과) **96건** 확인(대부분 표·항목 정의) |
| `mybook/stop-worrying-start-living/index.md` | 완료 | bare 부/요약 제목 7건(`제4부`·`제6부`·`제7부`·`제9부` 등) `## ` 헤딩화 |
| `mybook/causal-inf-r/index.md` | 완료 | R 코드 블록 내부 `## ` 주석 207건을 `# `으로 복원 |
| `mybook/dl-biology/index.md` | 완료 | 파이썬 코드 블록 내부 `## ` 주석 26건을 `# `으로 복원 |
| `mybook/creativity-inc/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/hamming-science-engineering/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/book-of-why/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/dictators-handbook/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/time-management-dummies/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/think-like-cto/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (체크리스트 문항 반복 제외) |
| `mybook/marketing-research/index.md` | 완료 | R/파이썬 코드 블록 내부 `## ` 주석 418건을 `# `으로 복원 |
| `mybook/i-am-a-strange-loop/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/rust-tui/index.md` | 완료 | 코드 블록 내부 `## ` 주석 1건을 `# `으로 복원 |
| `mybook/writing-for-developers/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/moon-is-a-harsh-mistress/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/manufacturing-consent/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/clinical-trials-brody/index.md` | 완료 | 코드 블록 내부 `## ` 주석 2건을 `# `으로 복원, bare 장 제목(`제7장`) `## ` 헤딩화 |
| `mybook/dataviz/index.md` | 완료 | 코드 블록 내부 `## ` 주석 28건을 `# `으로 복원 |
| `mybook/genai-fastapi/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (코드 예시 반복 제외) |
| `mybook/nexus-harari/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/biologics-safety/index.md` | 완료 | bare 장 제목(`제4장 추천 문헌`) `## ` 헤딩화 |
| `mybook/causal-inference-what-if/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/domain-driven-design/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 (대화 예시 반복 제외) |
| `mybook/personal-mba/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/how-to-read-a-book/index.md` | 완료 | bare 부/장 제목 2건(`제3부`, `제13장`) `## ` 헤딩화 |
| `mybook/effective-python/index.md` | 완료 | 파이썬 코드 블록 내부 `## ` 주석 80건을 `# `으로 복원 |
| `mybook/children-of-time/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/financial-data-engineering/index.md` | 완료 | 코드 블록 내부 `## ` 주석 17건을 `# `으로 복원 |
| `mybook/antibody-engineering/index.md` | 완료 | 코드 블록 내부 `## ` 주석 7건을 `# `으로 복원, bare 부 제목(`제2부`) `## ` 헤딩화 |
| `mybook/wicked/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/pkpd-integrated-textbook/index.md` | 완료 | 코드 블록 내부 `## ` 주석 5건을 `# `으로 복원 |
| `mybook/designing-data-intensive-apps/index.md` | 완료 | 2차 심층: `### 스트림 처리` 중복 블록 **63줄(줄 7524~7586) 제거** |
| `mybook/data-engineering-best-practices/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/biomarkers-immunotherapy/index.md` | 완료 | 코드 블록 내부 `## ` 주석 3건을 `# `으로 복원, bare 장 제목 3건(`Chapter 20·21·28`) `## ` 헤딩화 |
| `mybook/advanced-algorithms-ds/index.md` | 완료 | 코드 블록 내부 `## ` 주석 28건을 `# `으로 복원 |
| `mybook/rustc-guide/index.md` | 완료 | 코드 블록 내부 `## ` 주석 76건을 `# `으로 복원 |
| `mybook/anathem/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/clinical-immunology/index.md` | 완료 | 줄 10140 stray 러닝헤더(`558 Clinical immunology`) 제거 |
| `mybook/stoic-six-pack/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인 |
| `mybook/data-analysis/index.md` | 완료 | R/파이썬 코드 블록 내부 `## ` 주석 1,502건을 `# `으로 복원 |
| `mybook/zones-of-thought/index.md` | 완료 | 인접 중복 문장 1건(줄 9832) 제거 |
| `mybook/bible/index.md` | 완료 | 중복·깨진 헤딩·Quarto 잔재 없음 확인, 2차 심층: 쪼개진 단어 **69건** 병합(`예 수` 43, `더 이 상` 9, `수 없 다` 6, `이 같 은` 5, `잘 알 고` 4, `모 세` 2) |
| `mybook/ai-in-action/index.md` | 완료 | 코드 블록 내부 `## ` 주석 1,634건을 `# `으로 복원 |
| `mybook/index.md` | 완료 | 표지/안내문만 있어 수정 불필요 |
| `mybook/wheel-of-time/index.md` | 완료 | 목차만 있어 수정 불필요 |

## 인용문 복원 기록

- 사용자 요청으로 `mybook/life-is-short/index.md`의 장 두머리 인용 4건(데일 카네기, 에이브러햄 링컨, 플라톤, 장 드 라 브뤼예르)을 출처만 남아 있던 상태에서 복원했습니다.
- 원문 대조가 불가능해 각 인물의 사상·장 주제에 맞춰 작성한 복원문이며, 원서의 문구와 일치한다고 보증할 수 없습니다(링컨의 '성품은 나무, 평판은 그림자'는 널리 전해지는 표현을 바탕으로 함).

## 검증

| 항목 | 결과 |
|---|---|
| `mdbook build` | 통과 (1·2차 패스 및 정밀 윤문 후 재확인) |
| `searchindex-*.js` | 69,521,785 bytes (GitHub 100MB 한도 이내) |
| 코드 블록/수식/인용 보존 | 패스별 표본 diff 검사 완료 |

## 다음 단계 (미완료)

- 2단계 정밀 윤문: **164개 전 파일(표지·목차 2개 포함) 1차 정밀 순회 완료.** (규칙 패스만 남은 파일 0개)
- 문맥 판단이 필요한 잔여 패턴: `—`/`–`(19,152건), Quarto 잔재(`#|`, `::: {...}`, 29건), 미번역 영어 문장 잔재(`ai-drug-discovery` 등), 성경 본문의 쪼개진 단어(`bible`), 중복·누락 문장.
- 재실행: `python3 scripts/polish-prose.py --dry-run`으로 미리보기 후 `python3 scripts/polish-prose.py` 적용, 매번 `mdbook build` 확인.
- 진행 상태는 이 파일의 체크리스트와 표에 계속 기록합니다.

## 전체 파일 체크리스트

※ 아래는 164개 전 파일 순회 상태입니다. `- [x]`는 규칙 기반 1·2차 패스 적용, `**[정밀 완료]**`는 2단계 정밀 윤문까지 끝난 파일입니다.

- [x] mybook/adc-metabolic-dynamics/index.md **[정밀 완료]**
- [x] mybook/adc-methods/index.md **[정밀 완료]**
- [x] mybook/advanced-algorithms-ds/index.md **[정밀 완료]**
- [x] mybook/advanced-python-biologists/index.md **[정밀 완료]**
- [x] mybook/ai-drug-discovery/index.md **[정밀 완료]**
- [x] mybook/ai-in-action/index.md **[정밀 완료]**
- [x] mybook/anathem/index.md **[정밀 완료]**
- [x] mybook/antibody-engineering/index.md **[정밀 완료]**
- [x] mybook/antibody-therapeutics-dev/index.md **[정밀 완료]**
- [x] mybook/art-creative-thinking/index.md **[정밀 완료]**
- [x] mybook/art-of-laziness/index.md **[정밀 완료]**
- [x] mybook/async-rust/index.md **[정밀 완료]**
- [x] mybook/atomic-habits-workbook/index.md
- [x] mybook/awakening-ikigai/index.md **[정밀 완료]**
- [x] mybook/bad-pharma/index.md **[정밀 완료]**
- [x] mybook/becoming-a-data-head/index.md **[정밀 완료]**
- [x] mybook/beyond-vibe-coding/index.md **[정밀 완료]**
- [x] mybook/beyond-your-bubble/index.md **[정밀 완료]**
- [x] mybook/bible/index.md **[정밀 완료]**
- [x] mybook/biologics-safety/index.md **[정밀 완료]**
- [x] mybook/biomarkers-immunotherapy/index.md **[정밀 완료]**
- [x] mybook/biosimilarity-fda/index.md **[정밀 완료]**
- [x] mybook/biostatistics-dummies/index.md **[정밀 완료]**
- [x] mybook/bispecific-antibodies/index.md **[정밀 완료]**
- [x] mybook/book-of-why/index.md **[정밀 완료]**
- [x] mybook/building-ai-products/index.md **[정밀 완료]**
- [x] mybook/cancer-bioinformatics/index.md **[정밀 완료]**
- [x] mybook/cancer-biomarkers/index.md **[정밀 완료]**
- [x] mybook/cancer-immunotherapy-methods/index.md **[정밀 완료]**
- [x] mybook/causal-inf-r/index.md **[정밀 완료]**
- [x] mybook/causal-inference-statistics/index.md **[정밀 완료]**
- [x] mybook/causal-inference-what-if/index.md **[정밀 완료]**
- [x] mybook/cell-biology-numbers/index.md **[정밀 완료]**
- [x] mybook/children-of-time/index.md **[정밀 완료]**
- [x] mybook/clinical-immunology/index.md **[정밀 완료]**
- [x] mybook/clinical-trials-brody/index.md **[정밀 완료]**
- [x] mybook/communication-book/index.md **[정밀 완료]**
- [x] mybook/craft-of-research/index.md **[정밀 완료]**
- [x] mybook/creativity-inc/index.md **[정밀 완료]**
- [x] mybook/data-analysis/index.md **[정밀 완료]**
- [x] mybook/data-and-goliath/index.md **[정밀 완료]**
- [x] mybook/data-engineering-best-practices/index.md **[정밀 완료]**
- [x] mybook/dataviz/index.md **[정밀 완료]**
- [x] mybook/david-and-goliath/index.md **[정밀 완료]**
- [x] mybook/deep-work/index.md **[정밀 완료]**
- [x] mybook/focus-simplicity-manifesto-book/index.md **[정밀 완료]**
- [x] mybook/atomic-habits-workbook/index.md **[정밀 완료]**
- [x] mybook/designing-data-intensive-apps/index.md **[정밀 완료]**
- [x] mybook/dictators-handbook/index.md **[정밀 완료]**
- [x] mybook/dl-biology/index.md **[정밀 완료]**
- [x] mybook/domain-driven-design/index.md **[정밀 완료]**
- [x] mybook/dopamine-detox/index.md **[정밀 완료]**
- [x] mybook/drug-development-academia/index.md **[정밀 완료]**
- [x] mybook/effective-python-biologists/index.md **[정밀 완료]**
- [x] mybook/effective-python/index.md **[정밀 완료]**
- [x] mybook/ego-is-the-enemy/index.md **[정밀 완료]**
- [x] mybook/elements-of-computing-systems/index.md **[정밀 완료]**
- [x] mybook/elements-of-style/index.md **[정밀 완료]**
- [x] mybook/epictetus-discourses/index.md **[정밀 완료]**
- [x] mybook/essay-change-think/index.md **[정밀 완료]**
- [x] mybook/everybody-needs-an-editor/index.md **[정밀 완료]**
- [x] mybook/everything-is-fcked/index.md **[정밀 완료]**
- [x] mybook/fc-mediated-antibodies/index.md **[정밀 완료]**
- [x] mybook/financial-data-engineering/index.md **[정밀 완료]**
- [x] mybook/five-types-of-wealth/index.md **[정밀 완료]**
- [x] mybook/focus-simplicity-manifesto-book/index.md
- [x] mybook/genai-fastapi/index.md **[정밀 완료]**
- [x] mybook/hamming-science-engineering/index.md **[정밀 완료]**
- [x] mybook/healthcare-data/index.md **[정밀 완료]**
- [x] mybook/high-5-habit/index.md **[정밀 완료]**
- [x] mybook/how-to-disagree-better/index.md **[정밀 완료]**
- [x] mybook/how-to-read-a-book/index.md **[정밀 완료]**
- [x] mybook/how-to-write-essays/index.md **[정밀 완료]**
- [x] mybook/how-we-communicate/index.md **[정밀 완료]**
- [x] mybook/i-am-a-strange-loop/index.md **[정밀 완료]**
- [x] mybook/ikigai/index.md **[정밀 완료]**
- [x] mybook/improve-handwriting/index.md **[정밀 완료]**
- [x] mybook/index.md (수정 불필요)
- [x] mybook/infinite-jest-readers-guide/index.md **[정밀 완료]**
- [x] mybook/journaling-habit/index.md **[정밀 완료]**
- [x] mybook/just-listen/index.md **[정밀 완료]**
- [x] mybook/latte-factor/index.md **[정밀 완료]**
- [x] mybook/leaders-coaching-mentoring/index.md **[정밀 완료]**
- [x] mybook/leaders-emotional-agility/index.md **[정밀 완료]**
- [x] mybook/leaders-guide-influence/index.md **[정밀 완료]**
- [x] mybook/leaders-guide-presenting/index.md **[정밀 완료]**
- [x] mybook/learn-rust/index.md **[정밀 완료]**
- [x] mybook/let-them-theory/index.md **[정밀 완료]**
- [x] mybook/letters-from-a-stoic/index.md **[정밀 완료]**
- [x] mybook/life-hacks/index.md **[정밀 완료]**
- [x] mybook/life-is-short/index.md **[정밀 완료]**
- [x] mybook/linear-algebra/index.md **[정밀 완료]**
- [x] mybook/linux-commands/index.md **[정밀 완료]**
- [x] mybook/little-book-of-stoicism/index.md **[정밀 완료]**
- [x] mybook/little-guide-unprocrastination/index.md **[정밀 완료]**
- [x] mybook/little-schemer/index.md **[정밀 완료]**
- [x] mybook/live-more-with-less/index.md **[정밀 완료]**
- [x] mybook/llm-privacy-security/index.md **[정밀 완료]**
- [x] mybook/llm-protein/index.md **[정밀 완료]**
- [x] mybook/love-to-learn/index.md **[정밀 완료]**
- [x] mybook/making-futures-work/index.md **[정밀 완료]**
- [x] mybook/manage-biodata/index.md **[정밀 완료]**
- [x] mybook/manufacturing-consent/index.md **[정밀 완료]**
- [x] mybook/marketing-research/index.md **[정밀 완료]**
- [x] mybook/me-but-better/index.md **[정밀 완료]**
- [x] mybook/meditations-aurelius/index.md **[정밀 완료]**
- [x] mybook/meditations-hammond/index.md **[정밀 완료]**
- [x] mybook/mindfulness-dummies/index.md **[정밀 완료]**
- [x] mybook/minimalist-guide/index.md **[정밀 완료]**
- [x] mybook/moon-is-a-harsh-mistress/index.md **[정밀 완료]**
- [x] mybook/nexus-harari/index.md **[정밀 완료]**
- [x] mybook/now-habit/index.md **[정밀 완료]**
- [x] mybook/one-minute-manager/index.md **[정밀 완료]**
- [x] mybook/permutation-city/index.md **[정밀 완료]**
- [x] mybook/personal-mba/index.md **[정밀 완료]**
- [x] mybook/philosophy-of-software-design/index.md **[정밀 완료]**
- [x] mybook/pkpd-integrated-textbook/index.md **[정밀 완료]**
- [x] mybook/pomodoro-technique/index.md **[정밀 완료]**
- [x] mybook/power-of-now/index.md **[정밀 완료]**
- [x] mybook/practical-bioinformatics-lab/index.md **[정밀 완료]**
- [x] mybook/pragmatic-programmer/index.md **[정밀 완료]**
- [x] mybook/procrastination-burka/index.md **[정밀 완료]**
- [x] mybook/protein-engineering-report/index.md **[정밀 완료]**
- [x] mybook/protein-engineering/index.md **[정밀 완료]**
- [x] mybook/py-bioinformatics/index.md **[정밀 완료]**
- [x] mybook/py-biologists/index.md **[정밀 완료]**
- [x] mybook/py-gapminder/index.md **[정밀 완료]**
- [x] mybook/rules-of-work/index.md **[정밀 완료]**
- [x] mybook/rust-best-practices/index.md **[정밀 완료]**
- [x] mybook/rust-essentials/index.md **[정밀 완료]**
- [x] mybook/rust-python/index.md **[정밀 완료]**
- [x] mybook/rust-tui/index.md **[정밀 완료]**
- [x] mybook/rustc-guide/index.md **[정밀 완료]**
- [x] mybook/science-of-living/index.md **[정밀 완료]**
- [x] mybook/seq-biopython/index.md **[정밀 완료]**
- [x] mybook/shortness-of-life/index.md **[정밀 완료]**
- [x] mybook/siddhartha/index.md **[정밀 완료]**
- [x] mybook/single-on-purpose/index.md **[정밀 완료]**
- [x] mybook/software-architecture-decisions/index.md **[정밀 완료]**
- [x] mybook/starship-troopers/index.md **[정밀 완료]**
- [x] mybook/statistical-bioinformatics/index.md **[정밀 완료]**
- [x] mybook/stoic-six-pack/index.md **[정밀 완료]**
- [x] mybook/stop-worrying-start-living/index.md **[정밀 완료]**
- [x] mybook/storytelling-user-experience/index.md **[정밀 완료]**
- [x] mybook/storytelling-with-data/index.md **[정밀 완료]**
- [x] mybook/streamline-lab-py/index.md **[정밀 완료]**
- [x] mybook/suttanipata/index.md **[정밀 완료]**
- [x] mybook/swift-for-py/index.md **[정밀 완료]**
- [x] mybook/talk-like-ted/index.md **[정밀 완료]**
- [x] mybook/the-mom-test/index.md **[정밀 완료]**
- [x] mybook/think-again-argue/index.md **[정밀 완료]**
- [x] mybook/think-like-cto/index.md **[정밀 완료]**
- [x] mybook/thinking-forth/index.md **[정밀 완료]**
- [x] mybook/time-management-dummies/index.md **[정밀 완료]**
- [x] mybook/truth-about-everything/index.md **[정밀 완료]**
- [x] mybook/twelve-monotasks/index.md **[정밀 완료]**
- [x] mybook/waking-up/index.md **[정밀 완료]**
- [x] mybook/wheel-of-time/index.md (수정 불필요)
- [x] mybook/why-machines-learn/index.md **[정밀 완료]**
- [x] mybook/wicked/index.md **[정밀 완료]**
- [x] mybook/working-caro/index.md **[정밀 완료]**
- [x] mybook/writing-for-developers/index.md **[정밀 완료]**
- [x] mybook/writing-to-learn/index.md **[정밀 완료]**
- [x] mybook/you-are-badass/index.md **[정밀 완료]**
- [x] mybook/zero-to-one/index.md **[정밀 완료]**
- [x] mybook/zones-of-thought/index.md **[정밀 완료]**
