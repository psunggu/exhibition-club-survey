# AGENTS.md — 프로젝트 규칙 (AI 코딩 에이전트용)

> 최종 갱신: 2026-10-04. **여기에는 규칙만 적는다.**
> 왜 그렇게 정했는지와 무슨 일이 있었는지는 `docs/HISTORY.md`, 정기 갱신 절차는 `docs/OPERATIONS.md`.
> 이 문서는 세션마다 읽히므로 길어지면 그만큼 매번 비용이 든다 — 근거는 HISTORY 로 보낸다.

## 무엇인가

41교구 전시·박물관 동아리 사이트. Vite + React 해시 라우팅 SPA(`app/`), GitHub Pages 배포, Supabase(`public` 스키마).
라우트는 여덟 — `#/`(보드) · `#/calendar`(일정) · `#/survey` · `#/survey/datetime` · `#/survey/meal` · `#/survey/club` · `#/survey/google` · `#/survey/admin`. (`#/survey/etc` 는 2026-09-09 에 뺐다.) 꺼진 설정(`selfSurvey: false`)에서는 `datetime` · `club` 탭을 그리지 않고 그 주소는 관람 장소로 보낸다(2026-09-10, `visibleTabs()`).
모든 화면 맨 위에 **사이트 띠**(`SiteNav.tsx`) — 모임 일정 · 관람 정보 · 투표. 순서 · 문구는 운영자가 정했다. 회원 화면의 「관람 정보」 가 코드의 `board`(보드)다. 라우트를 더하면 `router.ts` 의 `SECTION_OF` 에도 적는다(안 적으면 tsc 가 멈춘다). 칸 높이 · 줄 높이를 px 로 박지 않는다 — 큰 글씨에서 어긋나고 겹친다. 화면 사이 이동은 띠만 맡는다 — 화면 안에 다른 화면으로 가는 링크 · 카드를 다시 두지 않는다.

| 화면 | 코드 | 데이터의 정본 |
|---|---|---|
| 보드 `#/` | `Board.tsx` | 전시 `public.events`(운영자가 Supabase 에서) · 공연 순위 `data/performances.ts`(KOPIS, `/rank`) · 영화 `data/movies.ts`(`npm run board:movies`) · 소식 한 줄 `events` 의 `type='소식'`(운영자 화면) |
| 일정 `#/calendar` | `Calendar.tsx` | 모임 `data/meetups.ts` · 정리봇 `app/public/weekly-digest.public.json`(`npm run digest:public`) |
| 설문 `#/survey/*` | `Survey.tsx` · `SurveyAdmin.tsx` | 회원 탭 넷(exhibition · datetime · meal · club) + `google`(화면만, `data/googleSurveys.ts`). DB 값에는 `etc` 도 있다(탭 없음). **투표는 톡방에서 올리고 결과도 톡방에서**(`config.js` 의 `selfSurvey: false`). 회원 화면 탭은 꺼진 설정에서 셋(관람 장소 · 식사·Tea · 구글 설문, `visibleTabs()`)이고 제목은 「… 투표 결과」(`categoryHeading()`). 운영자 화면 `#/survey/admin` 은 보드 소식 · 구글 설문 분석만 — 설문 만들기·고치기와 회원 명부는 같은 스위치로 꺼 두었다(2026-09-10) |
| 정적 | `survey-result.html` · `meal-review.html` | 회원용 설문 결과 · 운영진 식당 검토. `copyLiveAssets` 목록에 있다 |

구글 폼: 정기관람 날짜 설문은 `app/apps-script/date-survey.gs`(2026-10-06 가동, 사용법은 같은 폴더 README) — 응답 링크만 톡방에 올리고 결과도 톡방에서 나눈다. 응답 시트 · 폼 편집 링크는 어디에도 적지 않는다. `Code.gs` 는 미가동.

## 배포

- `main` 푸시 → `deploy-pages.yml` → `npm run build` 의 `dist/` → Pages. 라이브: https://psunggu.github.io/exhibition-club-survey/ (`#/calendar` · `survey-result.html`).
- **`app/public/` 은 `publicDir` 이 아니다.** `vite.config.ts` 의 `copyLiveAssets` 목록에 적은 것만 나간다. 새 정적 파일을 넣고 목록에 안 적으면 빌드는 통과하고 **배포된 사이트에서만 404** 다.
- `club-calendar.ics`(달력 구독)는 파일이 아니라 빌드 때 `meetups.ts` 에서 만든다(`calendarFeed` · `lib/ics.ts`). `TENTATIVE` 는 넣지 않는다.
- 옛 정적 페이지 넷은 2026-09-08 에 지웠다. `app/public/styles.css` · `notice.css` 는 `scope-legacy-css.mjs` 의 원본이라 남긴다.
- 옛 주소 `notice.html` 은 단톡방에 뿌려져 있어 `vite.config.ts` 가 `#/calendar` 리다이렉트 스텁을 만든다. 이 스텁을 지우면 옛 링크가 죽는다.
- 해시 라우팅을 히스토리 API 로 바꾸지 않는다 — 카카오톡 인앱 브라우저 때문이다.
- **`main` 은 직접 푸시가 막혀 있다**(ruleset). 모든 변경은 브랜치 + PR 이다. **콘텐츠만 바꾸는 커밋**(영화 · 모임 · 정리봇 · 문구)은 `npm run check:quick` 뒤 PR 을 열고 CI 가 통과하면 스스로 머지한다 — 리뷰를 기다리지 않는다. **화면 · 기능 변경**은 `npm run check` 까지. Supabase · 개인정보 · 인증 · 보안은 반드시 사람이 본 뒤 머지한다.
- Pages 배포 원천은 GitHub Actions 다(2026-09-08). `gh-pages` 브랜치는 없다.
- 영화 순위는 소유자 맥의 launchd(`scripts/update-movies-task.sh`, 등록 `scripts/install-launchd.sh movies`)가 PR 로 올려 머지한다. GitHub 러너는 KOBIS 에 못 붙는다. ruleset 에 우회 대상을 만들지 않는다.
- 정기 갱신용 스킬 `/ops` · `/digest` · `/meetup` · `/recheck` · `/scout` · `/rank` 와 서브에이전트 `ops` 는 `.claude/skills/` · `.claude/agents/` 에 있고 추적한다.

## 검사

- `npm run check:quick` — 빌드 + 정적 검사(약 15초, 보드 자료 ↔ CSP 정합성 `validate-board-data` 포함). `npm run check` — 여기에 Playwright 화면 검사(접근성 · 설문 · 사이트 띠 · 운영자 · 화면 대조)까지(약 2분).
- `screens:check` 는 화면이 **의도치 않게** 바뀌었는지 본다. 화면을 일부러 바꿨으면 `screens:save`. 영화 · 모임처럼 **콘텐츠가 바뀌어도 화면 숫자가 달라지므로** save 가 따라온다(`board:movies` 는 스스로 한다).
- 검사기가 못 잡는 것: 375px 가로 스크롤 · 캐시 버스팅 `?v=` 누락 · CSP 위반(브라우저 콘솔에만 뜬다) · React 가 만드는 iframe(`frame-src` 없음) · 달력 「오늘」 마커.
- `validate-survey-admin-ui` 는 `.admin-card` · `.note*` 같은 클래스 이름을 차례로 짚어 「몇 번째 설문」 을 고른다. **새 구역은 새 이름**(`.admin-news-card` · `.admin-guide*` · `.gdoc-*`)을 쓰고, 모양이 같으면 CSS 선택자만 더한다.
- 새 표 · 함수는 `validate-survey-schema.mjs` 의 `LOCKED` · `CALLABLE` 목록에 함께 적는다. 안 적으면 검사 밖이다.
- 검사기가 `dist/` 를 띄울 때는 `scripts/static-server.mjs` 의 `serveStatic` 만 쓰고 `http://127.0.0.1:포트` 로 연다(localhost 아님). `http.createServer` 를 베끼지 않는다 — 베낀 서버가 모든 네트워크에 열리고 `dist/` 밖 파일을 내줬다(2026-09-27).
- **비밀값 · 보안 설정**(2026-11-17): `validate-secrets`(API 키 · 토큰 · 암호 · 구글 문서 편집 주소 — 찾은 값은 가려 찍는다)와 `validate-security`(워크플로 권한 · 글자를 코드로 돌리는 화면 코드 · CSP 문구 · `.gitignore` 그물)가 `check:quick` 과 CI 에 있다. 커밋 · 푸시 직전 검사는 git 훅 — 컴퓨터마다 한 번 `npm run hooks:install`, `--no-verify` 로 건너뛰지 않는다. 키는 저장소 밖(`~/.config/exhibition-club/`, 600)에 두고 코드가 읽는다. 오탐은 그 줄에 `secret-scan:allow` — 이 표시나 두 검사기를 고치는 PR 은 사람이 본 뒤 머지한다. 걸렸을 때와 가끔 하는 점검(`npm run check:security` · 기록 전체)은 `docs/OPERATIONS.md` 6번.

## 개발 규칙

- **CSP 엄격.** 외부 CDN · 인라인 `<style>` · `style=` · 인라인 `<script>` 금지. 되는 것: React `style={{}}`, SVG 표현 속성(`<rect width fill>`). 안 되는 것: `style="…"` · `setAttribute('style')` · `<style>` 주입 · iframe. meta 의 `frame-ancestors` 는 브라우저가 무시한다 — 막고 있다고 믿지 말 것.
- 캐시 버스팅 `?v=YYYYMMDD-n`. `app/public/config.js` 를 고치면 `app/index.html` 의 `config.js?v=` 도 올린다(2026-09-27 부터 붙인다). 모바일 우선(375px 가로 스크롤 없음). `word-break: keep-all` 은 `body` 에 있다.
- **링크 미리보기 카드 · 홈 화면 아이콘**(2026-11-23): `app/index.html` 의 `og:*` · `<link rel="icon">` · `manifest.webmanifest`. 그림(`og-card.png` · `icons/`)은 `scripts/make-share-images.mjs` 가 그린다 — 문구 · 모양을 바꾸면 다시 돌리고 `?v=` 를 올린다(카카오톡이 옛 카드를 붙들고 있다). `og:image` 는 절대 주소, 주소의 `#` 뒤는 미리보기에 닿지 않아 화면마다 다른 카드를 만들 수 없다.
- **색 · 모서리 · 그림자 · 서체는 `app/public/tokens.css` 한 곳.** 다른 CSS 는 `var(--…)` 만. 팔레트 열다섯(중립 8 · 브랜드 3 · 상태 4), 새 색 금지. 그림 파일(포스터 · 보드 갈래 아이콘 `app/src/assets/board-icons/`)의 색은 예외 — 콘텐츠로 본다(2026-11-13). 색은 **상태**만 말한다 — 갈래는 글자로. `--warn` 은 확인 필요, `--stop` 은 마감 · 오류 전용.
- 여백은 4 · 8 · 12 · 16 · 22 · 32 눈금 — **새로 쓰는 값에만.** 기존 값은 손대지 않는다.
- 서체는 `app/public/fonts/` 의 Pretendard 서브셋(OFL). `@font-face` 는 `tokens.css`.

### 개인정보

- 회원에게 받는 것은 **이름 · 소속 구역** 둘뿐. 연락처 컬럼(`email` · `phone`) · 주소 · 생년월일 · 계좌 · 주민번호는 어떤 표에도 만들지 않는다. 항목을 늘리려면 처리방침 갱신과 재동의까지 계획한다.
- 이메일은 읽는 경로 자체를 만들지 않는다(`auth.users` 에만 남는다). 단체 메일 기능은 만들지 않는다. `auth.users` 를 읽자는 제안은 그 자체를 되묻는다.
- 결제 없음. 관람료 · 회비는 기록만. 계좌번호는 어떤 형태로도 저장하지 않는다.
- 실제 회원 데이터를 저장소 · 픽스처 · 문서 · 외부 도구에 넣지 않는다. 예시는 `docs/fixtures/sample-members.md`.
- **번들은 공개다.** 회원 이름 · 구역 목록 · 운영진 명단 · 내부 URL · 실명이 든 시트 주소를 소스에 적지 않는다. 화면 데이터는 RLS 를 통과한 API 응답으로만.
- 정리봇: 원본 `digest-*.json` 을 복사하지 않는다. 공개본은 `weekly-digest.public.json` 하나이고 `validate-weekly-digest.mjs` 가 실명 · 구역+이름 · 원문 형식을 막는다.
- 회원 식별: PK 는 `auth.users.id`, 교적부 규칙(동명이인 A/B)은 `unique (full_name, name_letter)`. 화면은 `구역 + 이름`, 집계는 `이름 + 문자`. 인증은 카카오 OAuth + 매직링크, **비밀번호 없음**, 운영진 승인제.

### DB

- **이 저장소의 표는 전부 `public` 이다.** `club` 스키마 규칙은 플랫폼 저장소 것이다. 새 표도 `public` 에 만든다.
- `public.events` 에는 nullable 컬럼만 더한다. 기존 컬럼의 타입 · 이름을 바꾸거나 지우지 않는다. `events` 는 anon 에게 select 만 열려 있고 쓰기 정책 · 권한을 만들지 않는다(`validate-supabase-readonly`).
- **잠긴 표**(`survey_notes` · `admin_guides`): 정책 없이 `revoke all … from anon, authenticated`, `security definer` 함수가 내준다. 함수 첫 줄에서 `public.survey_admin_ok(p_password)` — **읽기도 예외가 아니다.** `set search_path = pg_catalog, public, extensions`. `grant execute … to anon, authenticated` 를 빠뜨리면 앱이 못 부른다.
- **관문은 POST 로만 열린다** — `survey_admin_ok` 가 `request.method` 를 본다. PostgREST 는 휘발성으로 GET 을 막지 않는다. `notify pgrst` · 재시작으로 시간을 쓰지 말 것.
- **DB 를 고쳤다고 바깥이 바뀐 것은 아니다.** API 동작을 바꾸는 마이그레이션은 바깥에서 실제 요청을 쏴서 확인한다.
- 톡방 투표 결과를 DB 로 옮기는 절차는 지금 없다(2026-09-10, `docs/OPERATIONS.md` 1번). 설문 관리를 다시 켜서 옮길 때만 **결과만**(`imported_votes` · `imported_voters`) — 실명은 SQL 본문에도 주석에도 적지 않고, `202608270001b_poll_voters.template.sql` 을 채워 손으로 실행하고 저장하지 않는다.

## 일정 — `data/meetups.ts`

- **정본은 `MEETUPS` 다.** 이 문서에 일정을 베껴 적지 않는다.
- 새 항목은 **필수 필드만** 적는다(`id · date · chip · kind · regular · venueKind · title · time · venue · description`). 보드 전시를 함께 보는 모임이면 `eventIds`(보드 `events.id`)도 — 날짜가 지나면 그 전시가 보드에서 빠진다. 날짜 표기 · 상태 딱지 · 지도 링크 · 완료 처리 · 완료 줄 · 달력 격자 · 연도 묶음은 `withDefaults` 와 `isDone` · `monthsToShow` 가 낸다. **`kind` 를 손으로 옮기지 않는다.** 참석 인원처럼 자료에 없는 것을 남길 때만 `completedRow`.
- 「다가오는 확정 모임」 카드는 핵심 줄만 싣는다(`lib/meetupFacts.ts`) — 언제(`time` 의 첫 토막) · 어디(`venue` 의 첫 토막) · 모이는 곳(`time` 의 「… 집결」 토막) · 꼭 확인(`note` 의 첫 문장). 전문은 「자세히 보기」 팝업에 있다. 그래서 `time` 은 「오후 3시~6시 · 시청역 1번 출구 오후 2시 50분 집결」 꼴로, `note` 는 가장 중요한 문장을 맨 앞에 적는다. 예매 필수 · 마감 · 요금처럼 행동을 바꾸는 조건은 선택 필드 `must`(30자 안쪽, note 를 줄인 말)에, `meet` 는 `time` 에 집결이 없을 때만.
- **「이번 주 소식」**(2026-11-23 운영자 요청 — 「사이트에 들어가서 한눈에」): 일정 화면 맨 위에 정리봇 확인사항을 접지 않고 셋까지 보여 준다 — 모임에 관한 것(확정 · 취소 · 조율 중)이 앞, 줄마다 제목과 `text` 의 **첫 문장**만(`lib/digest.ts` 의 `topNews` · `newsLine`). 그래서 공개본의 `text` 는 가장 중요한 말을 첫 문장에 적는다. 전문 · 정해진 것 · 확인 중은 바로 아래 「자세히 보기」. 톡방에 올리는 주간 소식 글(`npm run notice`)은 운영자가 달라고 할 때만 만든다.
- `TENTATIVE` 는 **날짜를 맞추는 중**인 것만. 각자 보기로 한 것은 어디에도 두지 않는다 — 보드가 그 자리다.
- `monthsToShow` · `pastMonthsToShow` · `isDone` 은 `today` 를 인자로 받는다. 함수 안에서 `new Date()` 를 부르지 않는다 — 검사가 `frozen-clock.mjs` 로 시계를 묶는다.
- `validate-meetup-taxonomy` 는 `id · date · chip · kind · regular · venueKind` 가 붙어 있어야 읽는다. 그 사이에 주석을 끼우지 않는다.

## 보드

- **영화 순위는 거르지 않는다**(KOBIS 그대로). **전시 · 공연은 추천 순위(`recommended_rank`)가 있는 것만 한 목록에 15개까지**(2026-11-13 운영자 요청) — 순위는 관람평 · 예매 순위 · 공식 조회수로 매기고 근거를 `rating_reason` 에 적는다(`/rank`, 취향으로 빼지 않는다). 순위 없는 전시는 검색에만 뜨고, 그 지역에 순위가 하나도 없으면 날짜 순으로 채운다. **동아리가 함께 본 전시는 모임 날짜가 지나면 빠진다** — 모임 줄의 `eventIds`(`visitedEventIds`).
- **「이번 주 전시 소식」**(2026-11-23 운영자 요청): 전체 · 전시/행사 탭의 목록 위에 「새로 올림」(지난 7일 안에 들어온 전시, `created_at`)과 「곧 끝남」(7일 안에 끝나는 전시)을 묶음마다 셋까지, 나머지는 「더 보기」(`lib/boardWeek.ts`). 고른 지역의 것만 싣고 없으면 그리지 않는다. 줄을 누르면 그 제목으로 검색한다 — 곧 끝나는 전시는 순위가 없어 검색해야 카드가 나온다. 손으로 고르지 않는다(날짜가 정한다).
- 카드는 순위 줄(포스터 · 순위 · 제목 · 장소 · 기간 · 근거, 나머지는 「자세히 보기」). 포스터는 `events.image_url`(공식 페이지의 이미지 주소를 그대로) — 그 호스트가 `app/index.html` CSP 의 `img-src` 에 있어야 뜬다. 새 기관 포스터를 쓰면 호스트를 더하고, 이 PR 은 사람이 본 뒤 머지한다(보안).
- 갈래 탭은 일곱(2026-11-14) — 전체 · 전시/행사 · 뮤지컬 · 콘서트 · 클래식/무용 · 연극 · 영화(`CONTENT_TYPES`). 좁은 화면에서는 갈래 줄만 옆으로 민다(페이지는 안 밀린다). **뮤지컬 · 콘서트 · 클래식 · 무용 · 연극은 KOPIS 주간 예매 순위를 그대로**(`data/performances.ts`, 지역별 열 편 · 무용 다섯 편) — 영화처럼 거르지 않고, 끝난 공연만 화면에서 빠진다. 「전체」 에는 갈래마다 위의 셋. 손으로 고치지 않는다 — `/rank` 가 KOPIS 화면에서 읽어 `scripts/shows-from-kopis.mjs` 로 쓴다. `events` 의 옛 `공연` 행은 「클래식/무용」 탭 맨 위 「추천 음악공연」 으로 뜬다.
- 영화 · 공연 포스터도 남의 주소를 그대로 부른다 — 영화는 KOBIS 썸네일(`posterUrl` · `stills`), 공연은 KOPIS 의 줄인 그림(256px, 실패하면 원본). **그림 호스트 ↔ CSP `img-src` ↔ 순위 꼴은 `validate-board-data` 가 본다**(`--live` 를 붙이면 DB `image_url` 까지). `img-src` 에 `https:` 같은 넓은 출처를 적지 않는다.
- 영화는 `npm run board:movies`(KOBIS → `movies.ts` → 빌드 → 화면 기준 저장). 「최종 정보 업데이트」 는 `App.tsx` 의 `SITE_INFO_UPDATED_ON` **한 곳** — 스크립트가 올린다. 전시만 갈았으면 손으로 올린다. 자료를 안 갈았으면 날짜만 올리지 않는다.
- 전시 문구(주로 `events.recommendation`)에 모임 확정 · 집결을 적었으면 **모임이 끝난 뒤 과거형으로 바꾼다** — 날짜 규칙이 DB 문구에는 닿지 않는다. `/ops` 가 글 칸 넷(`recommendation` · `summary` · `notes` · `discount`)에서 찾아 주고 절차는 `docs/OPERATIONS.md` 5번.
- 소식 한 줄: 고르는 규칙은 `lib/news.ts` 의 `pickNews` 한 곳(보드와 운영자 화면이 같이 쓴다). `events` 원본에서 뽑는다(`filterEvents` 를 거치지 않는다). JSX 는 `.exhibition-page` 안. 기한은 며칠(1~180)로. 쓰기는 `news_admin_save` · `news_admin_delete` 만이고 **`type = '소식'` 조건을 빼면 보드 전체가 사정권이다.**

## 설문

- **투표는 톡방에서, 사이트는 결과만**(2026-09-09). `app/public/config.js` 의 `selfSurvey: false` 가 회원 응답을 끈다 — 모든 설문이 `mirrored` 와 같은 결과 화면이 되고 `submitResponse` 는 던진다. 응답 화면 코드는 얼마간 남긴다. 검사기는 `scripts/self-survey-config.mjs` 로 **켠 설정을 끼워** 그 코드를 재고, `validate-survey-ui` · `validate-survey-admin-ui` 끝에서 꺼진 설정도 잰다. 결과를 사이트에 옮겨 넣는 절차는 없다 — 결과는 톡방에서 나누고, 정해진 것만 요약 카드에 값으로 적는다(`docs/OPERATIONS.md` 1번).
- **일정이 지난 것은 날짜로 저절로 「지난」 쪽으로 간다 — 손으로 옮기지 않는다**(2026-09-26 운영자 요청). 모임은 `isDone`(날짜 < 오늘), 투표는 이어진 모임 날짜(`surveyIds` · `meetup_id`)가 지나면, 이어진 모임이 없으면 마감 30일 뒤(`UNLINKED_GRACE_DAYS`), 모임 요약은 `meetupId` 의 날짜가 지나면 「지난 투표」 맨 앞으로(`lib/surveyHistory.ts`). 요약(`meetingBrief.ts` 의 `BRIEFS`)은 새 모임을 **맨 앞에 더하고 지난 것을 지우지 않는다.**
- 설문은 **사이트에서 만들지 않는다**(2026-09-10). 투표는 톡방에서 올리고 결과도 거기서 나눈다. 운영자 화면의 「새 설문 올리기」·설문 카드·「지난 관람」 은 같은 `selfSurvey` 스위치로 꺼 두었다 — 코드와 DB 함수, 「이어지는 모임」(`meetup_id`) 은 그대로 있어 켜면 돌아온다. `meetups.ts` 의 `surveyIds` 와 `meetup_id` 는 둘 다 읽힌다(`surveyHistory.meetupOfSurvey`).
- `google` 은 화면에만 있는 갈래다. `SurveyCategory`(DB 다섯)와 `TabCategory`(+google)를 **합치지 않는다.** 운영자 화면의 「어느 화면에」 는 `POSTABLE_CATEGORY_ORDER`(넷).
- **`etc`(기타)는 탭 · 주소 · 운영자 선택지에 없지만 값은 지우지 않는다** — `toCategory` 가 모르는 값을 받아 주는 안전망이고 DB 제약도 그 값을 안다. `CATEGORY.etc.route` 는 첫 갈래로 간다.
- 운영진 전용 분석 가이드: 본문은 저장소에 없고 잠긴 표 `admin_guides` 에만. `GuideDoc.tsx` 에 도메인 문구를 하드코딩하지 않는다(`validate-survey-ui` 가 번들을 grep 한다). 구조화 JSON(`{ "sections": [...] }`), `{` 로 시작하지 않으면 마크다운 폴백. **렌더 중 throw 하지 않는다**(ErrorBoundary 가 없다). 본문 6만 자 제한 — 이미지는 data URI 로 넣지 않는다.

## 커밋

작성자 `psunggu <psunggu@users.noreply.github.com>`. 메시지는 한국어 또는 영어 명령형 한 줄. 근거가 길면 `docs/HISTORY.md` 에 한 문단.

## 다음 작업 후보 (2026-12-25)

한 줄씩만 적는다 — 자세한 내용 · 확인 방법 · 진행 기록은 `docs/BACKLOG.md`(세션마다 읽히지 않는다). 후보를 바꾸면 두 곳을 함께 고친다.

1. **새벽 배치 잠자기 — caffeinate 로는 안 됨** — 잠든 맥에서 배치가 몇 시간씩 매달리거나 실패한다: 재확인 10/12 · 10/26 · 11/9 · 11/16(AI 호출 실패 — 세션에서 다시 돌렸다), 영화 10/17 · 10/21(PR 없이 끝남) · 11/4(PR 이 열린 채 남음) · 11/11(다섯 시간 만에 머지), 재확인 11/23(일곱 시간 반 만에 끝남) · 11/30(터미널 Claude 로그인 만료로 AI 호출 실패 — `claude auth login` 은 사람, 세션에서 다시 돌렸다) · 12/7(시간 초과) · 12/14(로그인이 여드레 만에 또 만료) · 12/21(시간 초과). 깨어 있으면 1~4분이다. 새벽 깨우기 · 전원 · 시각 옮기기 중 결정.
2. **운영자 암호 재설정 확인** — 사람(10/4: 나중에).
3. **잠긴 표 백업** — `admin_guides` · `survey_notes` 보관 방법 결정.
4. **꺼 둔 설문 코드 존폐** — 결정. 가동한 적 없는 `Code.gs` 는 먼저 지울 수 있다.
5. **넓은 화면의 보드 폭** — 보류(휴대폰에서는 안 드러남).
6. **정리봇 공개본에 달력의 확정 모임 채우기** — 10/24 정기관람 · 11/14 산책이 「확정」 에서 빠져 세 번 손으로 넣었고(#261 · #262 · #268), 그 뒤 네 주는 정리봇이 스스로 실었지만 시각 · 집결은 세 번 다 손으로 채웠다(#278 · #281 · #285). 11/28 영화관람은 「조율 중」 으로 나와 달력에 올리며 카드도 손으로 맞췄다(#289). 12/13 송년회도 시각 · 장소를 운영자 공지문으로 손으로 채웠다(#311). `digest-to-public.mjs` 가 앞으로의 `MEETUPS` 로 빠진 모임 · 시각 · 집결 · 딱지를 채울지 결정.
7. **보드 포스터 무게** — 공연은 KOPIS 의 줄인 그림(256px, 12~20KB)으로 풀었다(#288). 남은 것은 전시 — 국립현대미술관 · 서울시립미술관 포스터가 한 장 0.2~1MB. 카톡 인앱에서 느린지 보고, 작은 그림 주소를 찾을지 · 그대로 둘지 결정.
8. **공연 순위 자동 갱신 — KOPIS 인증키(사람)** — 운영자: 다음에(11/14). 그때까지 `/rank` 때 세션이 KOPIS 화면에서 옮긴다(지금 자료는 12/13~12/19 집계). 신청은 회원가입 없이 kopis.or.kr 고객센터 → OPEN API(방법은 BACKLOG). 키는 저장소에 넣지 않는다.
9. **공연장 공식 음악공연 추천 — 결정** — 예술의전당 · 세종문화회관 · 경기 · 인천 후보를 모아 봤지만 넣지 않았다(KOPIS 순위가 같은 탭을 채우고, 넣으면 CSP 그림 호스트가 다섯 는다). 넣기로 하면 그때 다시 모은다.
10. **국립현대미술관 조회수를 못 읽는다 — 결정** — 11/22 에 목록 주소(`AjaxExhibitionList.do`)가 방화벽에 막혔다. 우회하지 않는다. 그날 `/rank` 는 NOL 주간 순위만 새로 읽고 조회수 근거는 11/13 값을 그대로 두었다. 11/29 에는 NOL 주간 순위도 보안 확인 화면에 막혀 순위를 새로 매기지 못했다(새 전시만 뒤에 붙임). 12/25 에는 내장 브라우저로 연 전시 상세 화면의 조회수와 NOL 주간 순위가 둘 다 읽혀 순위를 다시 매겼다. 앞으로도 이 길(상세 화면)로 할지 결정.
11. **2027년 운영방안 공지 — 운영자가 확정하면** — 일정 화면 「이번 주 소식」 에 「확정되면 이 화면에서 다시 공지합니다」 를 걸어 두었다(12/25). 정리봇 공개본을 새로 만들면 이 줄이 빠지므로 확정 전까지는 매번 다시 넣고, 확정되면 그 내용으로 바꾼다.

## AI 에이전트 역할

**Claude Code 가 구현과 배포를 담당한다** — 코드 · 콘텐츠 수정, 공식 출처 확인, 검증, 커밋 · PR · 배포. **Codex 는 선택적 2차 검토**로 사용자가 직접 부른다. `AI_COLLABORATION.md` 는 역할이 바뀌기 전 문서라 참고만 한다. 공식 행사 정보와 배포 여부의 최종 판단은 공식 출처와 저장소 상태를 다시 확인한 뒤 한다.
