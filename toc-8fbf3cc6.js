// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="index.html"><strong aria-hidden="true">1.</strong> 기계 번역 모음</a></span></li><li class="chapter-item expanded "><li class="part-title">컴퓨터 과학과 수학의 기초</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="linux-commands/index.html"><strong aria-hidden="true">2.</strong> 기초 리눅스 명령어</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="elements-of-computing-systems/index.html"><strong aria-hidden="true">3.</strong> 컴퓨팅 시스템의 구성 요소</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="linear-algebra/index.html"><strong aria-hidden="true">4.</strong> 선형대수학: 이론과 실습</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="advanced-algorithms-ds/index.html"><strong aria-hidden="true">5.</strong> 고급 알고리즘과 자료구조</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="hamming-science-engineering/index.html"><strong aria-hidden="true">6.</strong> 과학과 공학을 하는 기술</a></span></li><li class="chapter-item expanded "><li class="part-title">프로그래밍 언어와 파이썬</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="effective-python/index.html"><strong aria-hidden="true">7.</strong> 효율적인 파이썬</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="little-schemer/index.html"><strong aria-hidden="true">8.</strong> 리틀 스키머</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="thinking-forth/index.html"><strong aria-hidden="true">9.</strong> Thinking Forth: 문제 해결의 언어와 철학</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="swift-for-py/index.html"><strong aria-hidden="true">10.</strong> 파이썬 개발자를 위한 Swift</a></span></li><li class="chapter-item expanded "><li class="part-title">Rust 생태계</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="learn-rust/index.html"><strong aria-hidden="true">11.</strong> 파이썬 개발자를 위한 Rust</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="rust-essentials/index.html"><strong aria-hidden="true">12.</strong> Rust 핵심 가이드</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="rust-best-practices/index.html"><strong aria-hidden="true">13.</strong> Rust 프로그래밍 베스트 프랙티스</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="async-rust/index.html"><strong aria-hidden="true">14.</strong> 비동기 Rust</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="rust-tui/index.html"><strong aria-hidden="true">15.</strong> Rust 기반 TUI 개발 완벽 가이드</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="rustc-guide/index.html"><strong aria-hidden="true">16.</strong> Rust 컴파일러 개발 가이드</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="rust-python/index.html"><strong aria-hidden="true">17.</strong> Rust-Python 바인딩</a></span></li><li class="chapter-item expanded "><li class="part-title">소프트웨어 설계와 개발자 커리어</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="software-architecture-decisions/index.html"><strong aria-hidden="true">18.</strong> 소프트웨어 아키텍처 의사결정</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="think-like-cto/index.html"><strong aria-hidden="true">19.</strong> CTO처럼 생각하라</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="beyond-vibe-coding/index.html"><strong aria-hidden="true">20.</strong> 바이브 코딩 너머</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="writing-for-developers/index.html"><strong aria-hidden="true">21.</strong> 개발자를 위한 글쓰기</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pragmatic-programmer/index.html"><strong aria-hidden="true">22.</strong> 실용주의 프로그래머</a></span></li><li class="chapter-item expanded "><li class="part-title">소프트웨어 설계</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="philosophy-of-software-design/index.html"><strong aria-hidden="true">23.</strong> 소프트웨어 설계 철학</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="domain-driven-design/index.html"><strong aria-hidden="true">24.</strong> 도메인 주도 설계</a></span></li><li class="chapter-item expanded "><li class="part-title">인공지능과 머신러닝</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="why-machines-learn/index.html"><strong aria-hidden="true">25.</strong> 머신은 어떻게 학습하는가</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ai-in-action/index.html"><strong aria-hidden="true">26.</strong> AI의 실제 적용</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="building-ai-products/index.html"><strong aria-hidden="true">27.</strong> AI 제품 만들기</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="genai-fastapi/index.html"><strong aria-hidden="true">28.</strong> FastAPI로 AI 서비스 구축</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="llm-privacy-security/index.html"><strong aria-hidden="true">29.</strong> LLM 프라이버시와 보안</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="nexus-harari/index.html"><strong aria-hidden="true">30.</strong> 넥서스</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="accelerando/index.html"><strong aria-hidden="true">31.</strong> 컴퓨팅 시스템의 구성 요소</a></span></li><li class="chapter-item expanded "><li class="part-title">데이터 과학과 데이터 엔지니어링</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="data-analysis/index.html"><strong aria-hidden="true">32.</strong> 데이터 분석 가이드</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="py-gapminder/index.html"><strong aria-hidden="true">33.</strong> 파이썬 데이터 분석 및 시각화 실습</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="becoming-a-data-head/index.html"><strong aria-hidden="true">34.</strong> 데이터 헤드 되기</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="financial-data-engineering/index.html"><strong aria-hidden="true">35.</strong> 금융 데이터 엔지니어링</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="data-engineering-best-practices/index.html"><strong aria-hidden="true">36.</strong> 데이터 엔지니어링 실습</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="designing-data-intensive-apps/index.html"><strong aria-hidden="true">37.</strong> 데이터 집약적 애플리케이션 설계</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="data-and-goliath/index.html"><strong aria-hidden="true">38.</strong> 데이터와 골리앗</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="dataviz/index.html"><strong aria-hidden="true">39.</strong> 데이터 시각화 실습</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="storytelling-with-data/index.html"><strong aria-hidden="true">40.</strong> 데이터 스토리텔링</a></span></li><li class="chapter-item expanded "><li class="part-title">인과추론과 통계 모델링</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="causal-inf-r/index.html"><strong aria-hidden="true">41.</strong> R을 이용한 인과 추론</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="causal-inference-what-if/index.html"><strong aria-hidden="true">42.</strong> 인과추론 개론</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="causal-inference-statistics/index.html"><strong aria-hidden="true">43.</strong> 통계학에서의 인과추론</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="book-of-why/index.html"><strong aria-hidden="true">44.</strong> 왜의 과학 (The Book of Why)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="biostatistics-dummies/index.html"><strong aria-hidden="true">45.</strong> 바보도 이해하는 생명통계학</a></span></li><li class="chapter-item expanded "><li class="part-title">생명정보학과 계산생물학</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="py-biologists/index.html"><strong aria-hidden="true">46.</strong> 생명정보학 프로그래밍(초급)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="py-bioinformatics/index.html"><strong aria-hidden="true">47.</strong> 생명정보학 프로그래밍(중급)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="advanced-python-biologists/index.html"><strong aria-hidden="true">48.</strong> 생물학자를 위한 고급 파이썬</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="effective-python-biologists/index.html"><strong aria-hidden="true">49.</strong> 생물학자를 위한 효과적인 파이썬</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="seq-biopython/index.html"><strong aria-hidden="true">50.</strong> Biopython을 이용한 심화 생명정보학 분석</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="manage-biodata/index.html"><strong aria-hidden="true">51.</strong> 파이썬으로 생물학 데이터 관리하기</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="streamline-lab-py/index.html"><strong aria-hidden="true">52.</strong> 파이썬으로 연구실 효율화</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="practical-bioinformatics-lab/index.html"><strong aria-hidden="true">53.</strong> 생명정보학 실용 매뉴얼</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="statistical-bioinformatics/index.html"><strong aria-hidden="true">54.</strong> 계산통계학 핸드북</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="cancer-bioinformatics/index.html"><strong aria-hidden="true">55.</strong> 암 생명정보학</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="cell-biology-numbers/index.html"><strong aria-hidden="true">56.</strong> 숫자로 보는 세포생물학</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="dl-biology/index.html"><strong aria-hidden="true">57.</strong> 생물학을 위한 딥러닝</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="llm-protein/index.html"><strong aria-hidden="true">58.</strong> 단백질 생명정보학의 LLM</a></span></li><li class="chapter-item expanded "><li class="part-title">단백질 공학과 항체 치료제</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="protein-engineering/index.html"><strong aria-hidden="true">59.</strong> 단백질 공학 실전 가이드</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="protein-engineering-report/index.html"><strong aria-hidden="true">60.</strong> 단백질 공학: 현황 보고서</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="antibody-engineering/index.html"><strong aria-hidden="true">61.</strong> 항체 엔지니어링: 방법과 프로토콜</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="antibody-therapeutics-dev/index.html"><strong aria-hidden="true">62.</strong> 항체 치료제 개발</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="bispecific-antibodies/index.html"><strong aria-hidden="true">63.</strong> 이중특이성 항체</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="fc-mediated-antibodies/index.html"><strong aria-hidden="true">64.</strong> Fc 매개 항체 활성</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="adc-methods/index.html"><strong aria-hidden="true">65.</strong> ADC 방법 및 프로토콜</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="adc-metabolic-dynamics/index.html"><strong aria-hidden="true">66.</strong> ADC 대사 동역학</a></span></li><li class="chapter-item expanded "><li class="part-title">면역학과 바이오마커</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="clinical-immunology/index.html"><strong aria-hidden="true">67.</strong> 임상면역학</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="cancer-immunotherapy-methods/index.html"><strong aria-hidden="true">68.</strong> 암 면역치료 방법과 프로토콜</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="biomarkers-immunotherapy/index.html"><strong aria-hidden="true">69.</strong> 암 면역치료를 위한 바이오마커</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="cancer-biomarkers/index.html"><strong aria-hidden="true">70.</strong> 암 바이오마커</a></span></li><li class="chapter-item expanded "><li class="part-title">신약 개발과 바이오의약품 규제</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ai-drug-discovery/index.html"><strong aria-hidden="true">71.</strong> 약물 발견에서의 인공 지능</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="drug-development-academia/index.html"><strong aria-hidden="true">72.</strong> 학술 환경에서의 신약 개발 실무 안내서</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pkpd-integrated-textbook/index.html"><strong aria-hidden="true">73.</strong> 약동학과 약력학</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="clinical-trials-brody/index.html"><strong aria-hidden="true">74.</strong> 임상시험 제2판</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="biologics-safety/index.html"><strong aria-hidden="true">75.</strong> 바이오의약품 치료의 안전성</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="biosimilarity-fda/index.html"><strong aria-hidden="true">76.</strong> 바이오시밀러: FDA의 관점</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="healthcare-data/index.html"><strong aria-hidden="true">77.</strong> 실습으로 배우는 의료 데이터</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="bad-pharma/index.html"><strong aria-hidden="true">78.</strong> 제약사가 환자를 해치는 방법</a></span></li><li class="chapter-item expanded "><li class="part-title">비즈니스, 전략 및 리더십</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="personal-mba/index.html"><strong aria-hidden="true">79.</strong> 퍼스널 MBA</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="zero-to-one/index.html"><strong aria-hidden="true">80.</strong> 제로 투 원</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="the-mom-test/index.html"><strong aria-hidden="true">81.</strong> 엄마 테스트</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="making-futures-work/index.html"><strong aria-hidden="true">82.</strong> 작동하는 미래 만들기</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="marketing-research/index.html"><strong aria-hidden="true">83.</strong> 마케팅 조사</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="latte-factor/index.html"><strong aria-hidden="true">84.</strong> 라떼 팩터</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="five-types-of-wealth/index.html"><strong aria-hidden="true">85.</strong> 5가지 부의 비밀</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="one-minute-manager/index.html"><strong aria-hidden="true">86.</strong> 1분 매니저</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="rules-of-work/index.html"><strong aria-hidden="true">87.</strong> 일의 법칙</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="working-caro/index.html"><strong aria-hidden="true">88.</strong> 일하는 법</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="leaders-coaching-mentoring/index.html"><strong aria-hidden="true">89.</strong> 리더의 코칭과 멘토링</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="leaders-emotional-agility/index.html"><strong aria-hidden="true">90.</strong> 리더를 위한 정서적 민첩성 가이드</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="leaders-guide-influence/index.html"><strong aria-hidden="true">91.</strong> 리더를 위한 영향력 가이드</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="leaders-guide-presenting/index.html"><strong aria-hidden="true">92.</strong> 리더를 위한 프레젠테이션 가이드</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="dictators-handbook/index.html"><strong aria-hidden="true">93.</strong> 독재자의 핸드북: 왜 나쁜 행동이 거의 항상 좋은 정치인가</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="creativity-inc/index.html"><strong aria-hidden="true">94.</strong> 창의성을 지휘하라 (Creativity, Inc.)</a></span></li><li class="chapter-item expanded "><li class="part-title">커뮤니케이션과 설득</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="communication-book/index.html"><strong aria-hidden="true">95.</strong> 의사소통의 책</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-we-communicate/index.html"><strong aria-hidden="true">96.</strong> 우리는 어떻게 소통하는가?</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="just-listen/index.html"><strong aria-hidden="true">97.</strong> 그냥 들어라</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="talk-like-ted/index.html"><strong aria-hidden="true">98.</strong> TED처럼 말하기</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="think-again-argue/index.html"><strong aria-hidden="true">99.</strong> 다시 생각하기: 추론과 논증의 기술</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="beyond-your-bubble/index.html"><strong aria-hidden="true">100.</strong> 버블 너머로</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="storytelling-user-experience/index.html"><strong aria-hidden="true">101.</strong> 사용자 경험을 위한 스토리텔링</a></span></li><li class="chapter-item expanded "><li class="part-title">글쓰기와 연구</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to-read-a-book/index.html"><strong aria-hidden="true">102.</strong> 어떻게 책을 읽을 것인가</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="infinite-jest-readers-guide/index.html"><strong aria-hidden="true">103.</strong> 데이비드 포스터 월리스의 《무한한 농담》: 독자 안내서</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="elements-of-style/index.html"><strong aria-hidden="true">104.</strong> 스타일의 요소들</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="craft-of-research/index.html"><strong aria-hidden="true">105.</strong> 연구의 기술</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to-write-essays/index.html"><strong aria-hidden="true">106.</strong> 에세이 작성법</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="writing-to-learn/index.html"><strong aria-hidden="true">107.</strong> 쓰면서 배우기</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="everybody-needs-an-editor/index.html"><strong aria-hidden="true">108.</strong> 누구나 편집자가 필요하다</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="improve-handwriting/index.html"><strong aria-hidden="true">109.</strong> 손글씨 향상시키기</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="manufacturing-consent/index.html"><strong aria-hidden="true">110.</strong> 동의하게 만들기</a></span></li><li class="chapter-item expanded "><li class="part-title">생산성, 습관 및 삶의 설계</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="atomic-habits-workbook/index.html"><strong aria-hidden="true">111.</strong> 아토믹 해빗 워크북</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="high-5-habit/index.html"><strong aria-hidden="true">112.</strong> 하이파이브 습관</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="deep-work/index.html"><strong aria-hidden="true">113.</strong> 딥워크</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="now-habit/index.html"><strong aria-hidden="true">114.</strong> 지금 습관</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="twelve-monotasks/index.html"><strong aria-hidden="true">115.</strong> 열두 가지 단일 과업</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pomodoro-technique/index.html"><strong aria-hidden="true">116.</strong> 포모도로 테크닉</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="time-management-dummies/index.html"><strong aria-hidden="true">117.</strong> 누구나 쉽게 배우는 시간 관리</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="little-guide-unprocrastination/index.html"><strong aria-hidden="true">118.</strong> 미루지 않기 위한 작은 안내서</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="procrastination-burka/index.html"><strong aria-hidden="true">119.</strong> 미루는 습관 극복하기</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="dopamine-detox/index.html"><strong aria-hidden="true">120.</strong> 도파민 디톡스</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="focus-simplicity-manifesto-book/index.html"><strong aria-hidden="true">121.</strong> 포커스</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="journaling-habit/index.html"><strong aria-hidden="true">122.</strong> 저널링 습관</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="love-to-learn/index.html"><strong aria-hidden="true">123.</strong> 배우는 것을 사랑하기</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="life-hacks/index.html"><strong aria-hidden="true">124.</strong> 라이프핵</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="minimalist-guide/index.html"><strong aria-hidden="true">125.</strong> 미니멀리스트 가이드</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="live-more-with-less/index.html"><strong aria-hidden="true">126.</strong> 더 살고 덜 쓰기</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="art-of-laziness/index.html"><strong aria-hidden="true">127.</strong> 게으름의 기술</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="art-creative-thinking/index.html"><strong aria-hidden="true">128.</strong> 창의적 사고의 기술</a></span></li><li class="chapter-item expanded "><li class="part-title">철학, 불교 및 영성</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="meditations-aurelius/index.html"><strong aria-hidden="true">129.</strong> 명상록 (Meditations)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="meditations-hammond/index.html"><strong aria-hidden="true">130.</strong> 명상록 (마틴 해먼드 역)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="letters-from-a-stoic/index.html"><strong aria-hidden="true">131.</strong> 스토아 철학자의 편지</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="epictetus-discourses/index.html"><strong aria-hidden="true">132.</strong> 담화록 및 선집</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="stoic-six-pack/index.html"><strong aria-hidden="true">133.</strong> 스토아 철학 선집</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="little-book-of-stoicism/index.html"><strong aria-hidden="true">134.</strong> 스토아 철학 입문(小要)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="shortness-of-life/index.html"><strong aria-hidden="true">135.</strong> 짧은 인생에 대하여</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="life-is-short/index.html"><strong aria-hidden="true">136.</strong> 인생은 짧고 이 책도 짧다</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="siddhartha/index.html"><strong aria-hidden="true">137.</strong> 시다르타</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="suttanipata/index.html"><strong aria-hidden="true">138.</strong> 숫타니파타 (Sutta Nipāta)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="i-am-a-strange-loop/index.html"><strong aria-hidden="true">139.</strong> 나는 반응한다</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="anathem/index.html"><strong aria-hidden="true">140.</strong> 아나템 (Anathem)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="children-of-time/index.html"><strong aria-hidden="true">141.</strong> 시간의 아이들</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="permutation-city/index.html"><strong aria-hidden="true">142.</strong> 1부: 에덴 동산 구성</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="starship-troopers/index.html"><strong aria-hidden="true">143.</strong> 스타십 트루퍼스</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="moon-is-a-harsh-mistress/index.html"><strong aria-hidden="true">144.</strong> 달은 무자비한 밤의 여왕</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="zones-of-thought/index.html"><strong aria-hidden="true">145.</strong> 사고의 영역 시리즈 (The Zones of Thought Series)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="bible/index.html"><strong aria-hidden="true">146.</strong> 성경</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="mindfulness-dummies/index.html"><strong aria-hidden="true">147.</strong> 바보도 이해하는 마음챙김</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="waking-up/index.html"><strong aria-hidden="true">148.</strong> 깨어남</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="power-of-now/index.html"><strong aria-hidden="true">149.</strong> 지금 이 순간의 힘</a></span></li><li class="chapter-item expanded "><li class="part-title">휠 오브 타임 시리즈</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="wheel-of-time/index.html"><strong aria-hidden="true">150.</strong> 시간의 수레바퀴 (The Wheel of Time)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="wheel-of-time/00-new-spring.html"><strong aria-hidden="true">151.</strong> 0권: 새로운 봄 (New Spring)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="wheel-of-time/01-eye-of-the-world.html"><strong aria-hidden="true">152.</strong> 1권: 세상의 눈 (The Eye of the World)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="wheel-of-time/02-the-great-hunt.html"><strong aria-hidden="true">153.</strong> 2권: 대사냥 (The Great Hunt)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="wheel-of-time/03-the-dragon-reborn.html"><strong aria-hidden="true">154.</strong> 3권: 다시 태어난 용 (The Dragon Reborn)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="wheel-of-time/04-the-shadow-rising.html"><strong aria-hidden="true">155.</strong> 4권: 솟아오르는 그림자 (The Shadow Rising)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="wheel-of-time/05-the-fires-of-heaven.html"><strong aria-hidden="true">156.</strong> 5권: 천상의 불꽃 (The Fires of Heaven)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="wheel-of-time/06-lord-of-chaos.html"><strong aria-hidden="true">157.</strong> 6권: 혼돈의 군주 (Lord of Chaos)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="wheel-of-time/07-a-crown-of-swords.html"><strong aria-hidden="true">158.</strong> 7권: 검의 왕관 (A Crown of Swords)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="wheel-of-time/08-the-path-of-daggers.html"><strong aria-hidden="true">159.</strong> 8권: 단도들의 길 (The Path of Daggers)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="wheel-of-time/09-winters-heart.html"><strong aria-hidden="true">160.</strong> 9권: 겨울의 심장 (Winter&#39;s Heart)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="wheel-of-time/10-crossroads-of-twilight.html"><strong aria-hidden="true">161.</strong> 10권: 황혼의 교차로 (Crossroads of Twilight)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="wheel-of-time/11-knife-of-dreams.html"><strong aria-hidden="true">162.</strong> 11권: 칼날의 꿈 (Knife of Dreams)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="wheel-of-time/12-the-gathering-storm.html"><strong aria-hidden="true">163.</strong> 12권: 폭풍의 조짐 (The Gathering Storm)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="wheel-of-time/13-towers-of-midnight.html"><strong aria-hidden="true">164.</strong> 13권: 자정의 탑 (Towers of Midnight)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="wheel-of-time/14-a-memory-of-light.html"><strong aria-hidden="true">165.</strong> 14권: 빛의 기억 (A Memory of Light)</a></span></li><li class="chapter-item expanded "><li class="part-title">심리학과 자기계발</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ego-is-the-enemy/index.html"><strong aria-hidden="true">166.</strong> 에고는 적이다</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="stop-worrying-start-living/index.html"><strong aria-hidden="true">167.</strong> 자기관리론</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="ikigai/index.html"><strong aria-hidden="true">168.</strong> 이키가이</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="awakening-ikigai/index.html"><strong aria-hidden="true">169.</strong> 이키가이의 각성</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="me-but-better/index.html"><strong aria-hidden="true">170.</strong> 더 나아진 나</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="single-on-purpose/index.html"><strong aria-hidden="true">171.</strong> 혼자라서 완성되는 사람</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="you-are-badass/index.html"><strong aria-hidden="true">172.</strong> 넌 그냥 쩌는 사람이야</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="let-them-theory/index.html"><strong aria-hidden="true">173.</strong> 내버려두기</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="everything-is-fcked/index.html"><strong aria-hidden="true">174.</strong> 나는 완전 망했다</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="david-and-goliath/index.html"><strong aria-hidden="true">175.</strong> 다윗과 골리앗</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="truth-about-everything/index.html"><strong aria-hidden="true">176.</strong> 모든 것에 대한 진실</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="science-of-living/index.html"><strong aria-hidden="true">177.</strong> 삶의 과학</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="wicked/index.html"><strong aria-hidden="true">178.</strong> 위키드</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="essay-change-think/index.html"><strong aria-hidden="true">179.</strong> 당신의 생각을 바꾸는 101가지 생각</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to-disagree-better/index.html"><strong aria-hidden="true">180.</strong> 이견을 더 잘 표현하는 법</a></span></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split('#')[0].split('?')[0];
        if (current_page.endsWith('/')) {
            current_page += 'index.html';
        }
        const links = Array.prototype.slice.call(this.querySelectorAll('a'));
        const l = links.length;
        for (let i = 0; i < l; ++i) {
            const link = links[i];
            const href = link.getAttribute('href');
            if (href && !href.startsWith('#') && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The 'index' page is supposed to alias the first chapter in the book.
            // Check both with and without the '.html' suffix to be robust against pretty URLs
            if (link.href.replace(/\.html$/, '') === current_page.replace(/\.html$/, '')
                || i === 0
                && path_to_root === ''
                && current_page.endsWith('/index.html')) {
                link.classList.add('active');
                let parent = link.parentElement;
                while (parent) {
                    if (parent.tagName === 'LI' && parent.classList.contains('chapter-item')) {
                        parent.classList.add('expanded');
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', e => {
            if (e.target.tagName === 'A') {
                const clientRect = e.target.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                sessionStorage.setItem('sidebar-scroll-offset', clientRect.top - sidebarRect.top);
            }
        }, { passive: true });
        const sidebarScrollOffset = sessionStorage.getItem('sidebar-scroll-offset');
        sessionStorage.removeItem('sidebar-scroll-offset');
        if (sidebarScrollOffset !== null) {
            // preserve sidebar scroll position when navigating via links within sidebar
            const activeSection = this.querySelector('.active');
            if (activeSection) {
                const clientRect = activeSection.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                const currentOffset = clientRect.top - sidebarRect.top;
                this.scrollTop += currentOffset - parseFloat(sidebarScrollOffset);
            }
        } else {
            // scroll sidebar to current active section when navigating via
            // 'next/previous chapter' buttons
            const activeSection = document.querySelector('#mdbook-sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        const sidebarAnchorToggles = document.querySelectorAll('.chapter-fold-toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(el => {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define('mdbook-sidebar-scrollbox', MDBookSidebarScrollbox);


// ---------------------------------------------------------------------------
// Support for dynamically adding headers to the sidebar.

(function() {
    // This is used to detect which direction the page has scrolled since the
    // last scroll event.
    let lastKnownScrollPosition = 0;
    // This is the threshold in px from the top of the screen where it will
    // consider a header the "current" header when scrolling down.
    const defaultDownThreshold = 150;
    // Same as defaultDownThreshold, except when scrolling up.
    const defaultUpThreshold = 300;
    // The threshold is a virtual horizontal line on the screen where it
    // considers the "current" header to be above the line. The threshold is
    // modified dynamically to handle headers that are near the bottom of the
    // screen, and to slightly offset the behavior when scrolling up vs down.
    let threshold = defaultDownThreshold;
    // This is used to disable updates while scrolling. This is needed when
    // clicking the header in the sidebar, which triggers a scroll event. It
    // is somewhat finicky to detect when the scroll has finished, so this
    // uses a relatively dumb system of disabling scroll updates for a short
    // time after the click.
    let disableScroll = false;
    // Array of header elements on the page.
    let headers;
    // Array of li elements that are initially collapsed headers in the sidebar.
    // I'm not sure why eslint seems to have a false positive here.
    // eslint-disable-next-line prefer-const
    let headerToggles = [];
    // This is a debugging tool for the threshold which you can enable in the console.
    let thresholdDebug = false;

    // Updates the threshold based on the scroll position.
    function updateThreshold() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        // The number of pixels below the viewport, at most documentHeight.
        // This is used to push the threshold down to the bottom of the page
        // as the user scrolls towards the bottom.
        const pixelsBelow = Math.max(0, documentHeight - (scrollTop + windowHeight));
        // The number of pixels above the viewport, at least defaultDownThreshold.
        // Similar to pixelsBelow, this is used to push the threshold back towards
        // the top when reaching the top of the page.
        const pixelsAbove = Math.max(0, defaultDownThreshold - scrollTop);
        // How much the threshold should be offset once it gets close to the
        // bottom of the page.
        const bottomAdd = Math.max(0, windowHeight - pixelsBelow - defaultDownThreshold);
        let adjustedBottomAdd = bottomAdd;

        // Adjusts bottomAdd for a small document. The calculation above
        // assumes the document is at least twice the windowheight in size. If
        // it is less than that, then bottomAdd needs to be shrunk
        // proportional to the difference in size.
        if (documentHeight < windowHeight * 2) {
            const maxPixelsBelow = documentHeight - windowHeight;
            const t = 1 - pixelsBelow / Math.max(1, maxPixelsBelow);
            const clamp = Math.max(0, Math.min(1, t));
            adjustedBottomAdd *= clamp;
        }

        let scrollingDown = true;
        if (scrollTop < lastKnownScrollPosition) {
            scrollingDown = false;
        }

        if (scrollingDown) {
            // When scrolling down, move the threshold up towards the default
            // downwards threshold position. If near the bottom of the page,
            // adjustedBottomAdd will offset the threshold towards the bottom
            // of the page.
            const amountScrolledDown = scrollTop - lastKnownScrollPosition;
            const adjustedDefault = defaultDownThreshold + adjustedBottomAdd;
            threshold = Math.max(adjustedDefault, threshold - amountScrolledDown);
        } else {
            // When scrolling up, move the threshold down towards the default
            // upwards threshold position. If near the bottom of the page,
            // quickly transition the threshold back up where it normally
            // belongs.
            const amountScrolledUp = lastKnownScrollPosition - scrollTop;
            const adjustedDefault = defaultUpThreshold - pixelsAbove
                + Math.max(0, adjustedBottomAdd - defaultDownThreshold);
            threshold = Math.min(adjustedDefault, threshold + amountScrolledUp);
        }

        if (documentHeight <= windowHeight) {
            threshold = 0;
        }

        if (thresholdDebug) {
            const id = 'mdbook-threshold-debug-data';
            let data = document.getElementById(id);
            if (data === null) {
                data = document.createElement('div');
                data.id = id;
                data.style.cssText = `
                    position: fixed;
                    top: 50px;
                    right: 10px;
                    background-color: 0xeeeeee;
                    z-index: 9999;
                    pointer-events: none;
                `;
                document.body.appendChild(data);
            }
            data.innerHTML = `
                <table>
                  <tr><td>documentHeight</td><td>${documentHeight.toFixed(1)}</td></tr>
                  <tr><td>windowHeight</td><td>${windowHeight.toFixed(1)}</td></tr>
                  <tr><td>scrollTop</td><td>${scrollTop.toFixed(1)}</td></tr>
                  <tr><td>pixelsAbove</td><td>${pixelsAbove.toFixed(1)}</td></tr>
                  <tr><td>pixelsBelow</td><td>${pixelsBelow.toFixed(1)}</td></tr>
                  <tr><td>bottomAdd</td><td>${bottomAdd.toFixed(1)}</td></tr>
                  <tr><td>adjustedBottomAdd</td><td>${adjustedBottomAdd.toFixed(1)}</td></tr>
                  <tr><td>scrollingDown</td><td>${scrollingDown}</td></tr>
                  <tr><td>threshold</td><td>${threshold.toFixed(1)}</td></tr>
                </table>
            `;
            drawDebugLine();
        }

        lastKnownScrollPosition = scrollTop;
    }

    function drawDebugLine() {
        if (!document.body) {
            return;
        }
        const id = 'mdbook-threshold-debug-line';
        const existingLine = document.getElementById(id);
        if (existingLine) {
            existingLine.remove();
        }
        const line = document.createElement('div');
        line.id = id;
        line.style.cssText = `
            position: fixed;
            top: ${threshold}px;
            left: 0;
            width: 100vw;
            height: 2px;
            background-color: red;
            z-index: 9999;
            pointer-events: none;
        `;
        document.body.appendChild(line);
    }

    function mdbookEnableThresholdDebug() {
        thresholdDebug = true;
        updateThreshold();
        drawDebugLine();
    }

    window.mdbookEnableThresholdDebug = mdbookEnableThresholdDebug;

    // Updates which headers in the sidebar should be expanded. If the current
    // header is inside a collapsed group, then it, and all its parents should
    // be expanded.
    function updateHeaderExpanded(currentA) {
        // Add expanded to all header-item li ancestors.
        let current = currentA.parentElement;
        while (current) {
            if (current.tagName === 'LI' && current.classList.contains('header-item')) {
                current.classList.add('expanded');
            }
            current = current.parentElement;
        }
    }

    // Updates which header is marked as the "current" header in the sidebar.
    // This is done with a virtual Y threshold, where headers at or below
    // that line will be considered the current one.
    function updateCurrentHeader() {
        if (!headers || !headers.length) {
            return;
        }

        // Reset the classes, which will be rebuilt below.
        const els = document.getElementsByClassName('current-header');
        for (const el of els) {
            el.classList.remove('current-header');
        }
        for (const toggle of headerToggles) {
            toggle.classList.remove('expanded');
        }

        // Find the last header that is above the threshold.
        let lastHeader = null;
        for (const header of headers) {
            const rect = header.getBoundingClientRect();
            if (rect.top <= threshold) {
                lastHeader = header;
            } else {
                break;
            }
        }
        if (lastHeader === null) {
            lastHeader = headers[0];
            const rect = lastHeader.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top >= windowHeight) {
                return;
            }
        }

        // Get the anchor in the summary.
        const href = '#' + lastHeader.id;
        const a = [...document.querySelectorAll('.header-in-summary')]
            .find(element => element.getAttribute('href') === href);
        if (!a) {
            return;
        }

        a.classList.add('current-header');

        updateHeaderExpanded(a);
    }

    // Updates which header is "current" based on the threshold line.
    function reloadCurrentHeader() {
        if (disableScroll) {
            return;
        }
        updateThreshold();
        updateCurrentHeader();
    }


    // When clicking on a header in the sidebar, this adjusts the threshold so
    // that it is located next to the header. This is so that header becomes
    // "current".
    function headerThresholdClick(event) {
        // See disableScroll description why this is done.
        disableScroll = true;
        setTimeout(() => {
            disableScroll = false;
        }, 100);
        // requestAnimationFrame is used to delay the update of the "current"
        // header until after the scroll is done, and the header is in the new
        // position.
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                // Closest is needed because if it has child elements like <code>.
                const a = event.target.closest('a');
                const href = a.getAttribute('href');
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    threshold = targetElement.getBoundingClientRect().bottom;
                    updateCurrentHeader();
                }
            });
        });
    }

    // Takes the nodes from the given head and copies them over to the
    // destination, along with some filtering.
    function filterHeader(source, dest) {
        const clone = source.cloneNode(true);
        clone.querySelectorAll('mark').forEach(mark => {
            mark.replaceWith(...mark.childNodes);
        });
        dest.append(...clone.childNodes);
    }

    // Scans page for headers and adds them to the sidebar.
    document.addEventListener('DOMContentLoaded', function() {
        const activeSection = document.querySelector('#mdbook-sidebar .active');
        if (activeSection === null) {
            return;
        }

        const main = document.getElementsByTagName('main')[0];
        headers = Array.from(main.querySelectorAll('h2, h3, h4, h5, h6'))
            .filter(h => h.id !== '' && h.children.length && h.children[0].tagName === 'A');

        if (headers.length === 0) {
            return;
        }

        // Build a tree of headers in the sidebar.

        const stack = [];

        const firstLevel = parseInt(headers[0].tagName.charAt(1));
        for (let i = 1; i < firstLevel; i++) {
            const ol = document.createElement('ol');
            ol.classList.add('section');
            if (stack.length > 0) {
                stack[stack.length - 1].ol.appendChild(ol);
            }
            stack.push({level: i + 1, ol: ol});
        }

        // The level where it will start folding deeply nested headers.
        const foldLevel = 3;

        for (let i = 0; i < headers.length; i++) {
            const header = headers[i];
            const level = parseInt(header.tagName.charAt(1));

            const currentLevel = stack[stack.length - 1].level;
            if (level > currentLevel) {
                // Begin nesting to this level.
                for (let nextLevel = currentLevel + 1; nextLevel <= level; nextLevel++) {
                    const ol = document.createElement('ol');
                    ol.classList.add('section');
                    const last = stack[stack.length - 1];
                    const lastChild = last.ol.lastChild;
                    // Handle the case where jumping more than one nesting
                    // level, which doesn't have a list item to place this new
                    // list inside of.
                    if (lastChild) {
                        lastChild.appendChild(ol);
                    } else {
                        last.ol.appendChild(ol);
                    }
                    stack.push({level: nextLevel, ol: ol});
                }
            } else if (level < currentLevel) {
                while (stack.length > 1 && stack[stack.length - 1].level > level) {
                    stack.pop();
                }
            }

            const li = document.createElement('li');
            li.classList.add('header-item');
            li.classList.add('expanded');
            if (level < foldLevel) {
                li.classList.add('expanded');
            }
            const span = document.createElement('span');
            span.classList.add('chapter-link-wrapper');
            const a = document.createElement('a');
            span.appendChild(a);
            a.href = '#' + header.id;
            a.classList.add('header-in-summary');
            filterHeader(header.children[0], a);
            a.addEventListener('click', headerThresholdClick);
            const nextHeader = headers[i + 1];
            if (nextHeader !== undefined) {
                const nextLevel = parseInt(nextHeader.tagName.charAt(1));
                if (nextLevel > level && level >= foldLevel) {
                    const toggle = document.createElement('a');
                    toggle.classList.add('chapter-fold-toggle');
                    toggle.classList.add('header-toggle');
                    toggle.addEventListener('click', () => {
                        li.classList.toggle('expanded');
                    });
                    const toggleDiv = document.createElement('div');
                    toggleDiv.textContent = '❱';
                    toggle.appendChild(toggleDiv);
                    span.appendChild(toggle);
                    headerToggles.push(li);
                }
            }
            li.appendChild(span);

            const currentParent = stack[stack.length - 1];
            currentParent.ol.appendChild(li);
        }

        const onThisPage = document.createElement('div');
        onThisPage.classList.add('on-this-page');
        onThisPage.append(stack[0].ol);
        const activeItemSpan = activeSection.parentElement;
        activeItemSpan.after(onThisPage);
    });

    document.addEventListener('DOMContentLoaded', reloadCurrentHeader);
    document.addEventListener('scroll', reloadCurrentHeader, { passive: true });
})();

