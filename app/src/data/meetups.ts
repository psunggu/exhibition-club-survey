/**
 * 달력에 뜨는 모임. **notice.html · notice.js 에서 기계적으로 뽑았다**
 * (scratchpad/gen-meetups2.mjs). 손으로 옮겨 적지 않았다.
 *
 * **여기가 임시 자리다.** 모임은 R-03-02 에서 `club.meetups` 로 옮긴다.
 *
 * 지울 때 함께 볼 곳
 *   app/src/Calendar.tsx  byDate · upcoming · completed · open · monthsToShow · pastMonthsToShow
 *   scripts/validate-weekly-digest.mjs  일정 대조 블록
 *
 * 옛 notice.html 은 달력 칸 42개를 손으로 써 넣었다. 이식본은 날짜에서 격자를
 * 만들고 여기 있는 모임을 얹는다 — 달이 바뀌어도 손댈 것이 없다.
 *
 * ── 7월 두 건의 `regular` 를 true 로 되돌렸다 (2026-08-30) ──────
 * 톡방 원문에서 방장이 톡게시판 **공지**로 `[7월 1차 정기관람]` ·
 * `[7월 2차 정기관람]` 을 올렸으므로, 원문대로는 둘 다 정기관람이다.
 *
 * 2026-08-21 에는 이 둘을 false 로 두기로 했었다 — 지난 달력 색을 이제 와서
 * 바꾸지 않기로 한 것이다. 그 결정을 뒤집은 이유는 **달력 색 규칙이 달라져서**다.
 * 갈래마다 다른 색을 칠하던 것을 그만두고 정기/수시 두 갈래만 색으로 가르면서,
 * 완료된 칸은 정기든 수시든 같은 회색이 되었다 — 정기에만 왼쪽에 초록 선이 하나 선다.
 * 지난 달력이 뒤집히는 폭이 그만큼 작아졌고, 반대로 플래그를 false 로 두면
 * 제목이 「7월 정기관람」 인 칸과 「9월 정기관람」 인 칸이 서로 다르게 그려진다.
 * 같은 것을 같게 그리는 쪽을 택했다.
 *
 * 분류 검사(scripts/validate-meetup-taxonomy.mjs)의 회차 번호 규칙은 그대로
 * 2026-08-22 부터만 본다 — 7월 제목의 ①② 는 실제로 두 번 모인 것이라 맞는 표기다.
 */

export type MeetupKind = 'conf' | 'done' | 'dead' | 'tent'

/**
 * 어떤 자리인가. **상태(`kind`)와 섞지 않는다** — 이쪽은 달력에서 색을 갖지 않고,
 * 달력 아래 「이번 달 모임」 목록에서 글자로만 읽힌다.
 *
 * 옛 `movie: boolean` 이 여기로 흡수됐다. 불리언 하나로는 박물관 투어와 전시 관람을
 * 가를 방법이 제목 글자밖에 없었다.
 *
 * 이름이 `venue` 가 아닌 것은 그 자리가 이미 차 있어서다 — `venue` 는
 * '퐁피두센터 한화' 처럼 **장소 이름**을 담는 칸이고 팝업이 그대로 찍는다.
 */
export type VenueKind = '전시' | '박물관' | '영화' | '공연' | '모임'

export type Meetup = {
  id: string
  /** ISO 날짜. 달력 칸을 찾는 열쇠다 */
  date: string
  /** 달력 칸에 뜨는 짧은 글 */
  chip: string
  kind: MeetupKind
  /**
   * 달마다 한 번 도는 정기관람인가. 아니면 그때그때 잡힌 수시 모임이다.
   *
   * 옛 이름은 `official` 이었는데 「공식 계정」 처럼 읽혀서 바꿨다.
   * 달력에서 **색을 가르는 두 축 가운데 하나**다 (다른 하나는 `kind`).
   */
  regular: boolean
  venueKind: VenueKind
  status: string
  tone: string
  title: string
  dateLabel: string
  time: string
  venue: string
  description: string
  note: string
  infoUrl: string
  infoLabel: string
  mapUrl: string
  /** '완료된 모임' 목록에 뜨는 한 줄. 제목과 다른 문구다 */
  completedRow: string
  /**
   * 이 모임을 정하려고 돌린 설문들의 id.
   *
   * **왜 설문이 아니라 모임 쪽에 적나.** 설문이 모임보다 먼저 태어나기 때문이다 —
   * 9월 설문 안내문이 「가장 많이 받은 전시로 9월 정기 관람을 잡습니다」 인 것처럼,
   * 설문을 만드는 때에는 그 모임이 아직 없다. 모임은 언제나 나중에 확정되므로
   * 모임 줄을 쓸 때 설문 id 를 함께 적는 것이 순서에 맞고 잊을 일이 적다.
   *
   * 한 모임에 전시 설문과 식사 설문이 둘 다 붙을 수 있어 처음부터 배열이다.
   * 비워 두면 그 모임과 이어진 설문이 없다는 뜻이고, 설문 화면은 **아무것도 추측하지 않는다.**
   */
  surveyIds?: string[]
  /**
   * 이 모임에서 함께 본 보드 전시 — `public.events` 의 id.
   * 모임 날짜가 지나면(`isDone`) 보드에서 빠진다. 이미 본 것을 다시 추천하지 않는다
   * (2026-11-13 운영자 요청 「동아리에서 관람을 한 것은 제외」). 비우면 아무것도 빼지 않는다.
   * id~status 사이에 적지 않는다(validate-meetup-taxonomy 가 그 줄들을 연속으로 읽는다).
   */
  eventIds?: string[]
  /**
   * 카드 「모이는 곳」. 비우면 time 의 「… 집결」 토막에서 짓는다(lib/meetupFacts.ts).
   * time 에 집결이 없을 때만 적는다. 여기에만 있는 사실을 적지 않는다 — 팝업은 이 칸을 안 보여 준다.
   */
  meet?: string
  /**
   * 카드 「꼭 확인」 — 모르면 헛걸음하는 것(예매 필수 · 마감일 · 요금). 30자 안쪽.
   * 비우면 note 의 첫 문장. note 를 줄인 말이어야 한다 — 팝업은 note 전문을 보여 준다.
   * 공지 이미지는 카드까지만 찍으므로 행동을 바꾸는 사실은 여기에 둔다.
   * id~status 사이에 적지 않는다(validate-meetup-taxonomy 가 그 줄들을 연속으로 읽는다).
   */
  must?: string
}

/**
 * **새 항목은 필수 필드만 적는다** (2026-09-08). 나머지는 `withDefaults` 가 채운다.
 *
 * 예전에는 항목마다 열일곱 칸을 다 적었다 — 그 가운데 날짜 표기 · 상태 딱지 · 지도 링크는
 * 다른 칸에서 그대로 나오는 값이라 손으로 적을수록 어긋날 자리만 늘었다.
 * 기존 항목은 다 적힌 채로 두었다. 적힌 값이 있으면 그것이 이긴다.
 *
 * 채워지는 것
 *   dateLabel   date 에서          '2026. 7. 5. (일)'
 *   status·tone kind·regular 에서  conf+regular → 공식 정기관람/official · conf → 확정/conf
 *                                  done → 완료/done · dead → 예매 마감/dead · tent → 조율 중/tent
 *   mapUrl      venue 로 카카오맵 검색 (원치 않으면 mapUrl: '' 를 적는다)
 *   description · note · infoUrl · infoLabel · completedRow   빈 문자열
 */
export type MeetupInput =
  Omit<Meetup, 'dateLabel' | 'status' | 'tone' | 'mapUrl' | 'note' | 'infoUrl' | 'infoLabel' | 'completedRow' | 'description'>
  & Partial<Pick<Meetup, 'dateLabel' | 'status' | 'tone' | 'mapUrl' | 'note' | 'infoUrl' | 'infoLabel' | 'completedRow' | 'description'>>

const WEEKDAY_KO = ['일', '월', '화', '수', '목', '금', '토']

/** '2026-07-05' → '2026. 7. 5. (일)' — 옛 notice.js 가 쓰던 표기 그대로 */
export function koDateLabel(iso: string): string {
  const [y = 0, m = 1, d = 1] = iso.split('-').map(Number)
  const day = new Date(Date.UTC(y, m - 1, d)).getUTCDay()
  return `${y}. ${m}. ${d}. (${WEEKDAY_KO[day]})`
}

const DEFAULT_STATUS: Record<MeetupKind, [status: string, tone: string]> = {
  conf: ['확정', 'conf'],
  done: ['완료', 'done'],
  dead: ['예매 마감', 'dead'],
  tent: ['조율 중', 'tent'],
}

export function withDefaults(rows: MeetupInput[]): Meetup[] {
  return rows.map((r) => {
    const [status, tone] = r.kind === 'conf' && r.regular ? ['공식 정기관람', 'official'] : DEFAULT_STATUS[r.kind]
    return {
      dateLabel: koDateLabel(r.date),
      status,
      tone,
      description: '',
      note: '',
      infoUrl: '',
      infoLabel: '',
      mapUrl: r.venue ? `https://map.kakao.com/?q=${encodeURIComponent(r.venue)}` : '',
      completedRow: '',
      ...r,
    }
  })
}

export const MEETUPS: Meetup[] = withDefaults([
  {
    id: 'kickoff',
    date: '2026-07-05',
    chip: '킥오프 12:30',
    kind: 'done',
    regular: false,
    venueKind: '모임',
    status: '완료',
    tone: 'done',
    title: '킥오프 첫모임',
    dateLabel: '2026. 7. 5. (일)',
    time: '오후 12:30',
    venue: '2별관 2층',
    description: '41교구 전시·박물관 동아리의 운영 방향과 첫 전시 일정을 함께 나눈 시작 모임입니다.',
    note: '완료된 일정입니다.',
    infoUrl: '',
    infoLabel: '',
    mapUrl: '',
    completedRow: '7/5 (일) 12:30 킥오프 첫모임 · 2별관 2층'
  },
  {
    id: 'cubist-weekend',
    date: '2026-07-11',
    chip: '큐비스트 16시',
    kind: 'done',
    regular: true,
    venueKind: '전시',
    status: '완료',
    tone: 'done',
    title: '7월 정기관람 ① 〈큐비스트〉 주말 관람',
    dateLabel: '2026. 7. 11. (토)',
    time: '오후 4시',
    venue: '퐁피두센터 한화',
    description: '1907년부터 1927년까지 전개된 큐비즘의 흐름을 퐁피두센터 소장품 91점과 한국 근현대 회화로 살펴보는 개관전입니다.',
    note: '완료된 일정입니다.',
    infoUrl: 'https://www.centrepompidou-hanwha.kr/exhibition/detail?seq=96&status=INACTIVE',
    infoLabel: '공식 전시 정보 보기 →',
    mapUrl: 'https://map.kakao.com/?q=%ED%90%81%ED%94%BC%EB%91%90%EC%84%BC%ED%84%B0%20%ED%95%9C%ED%99%94',
    completedRow: '7/11 (토) 16:00 7월 정기관람 ① 〈큐비스트〉 주말 관람 · 퐁피두센터 한화'
  },
  {
    id: 'seongryul',
    date: '2026-07-26',
    chip: '성률전 관람',
    kind: 'done',
    regular: false,
    venueKind: '전시',
    status: '완료',
    tone: 'done',
    title: '성률 기획전 〈여름을 닮은 우리〉',
    dateLabel: '2026. 7. 26. (일)',
    time: '3부 예배 후',
    venue: '단체방 공지 장소',
    description: '성률 작가가 애정 어린 시선으로 포착한 여름의 조각들을 한데 모은 기획전을 함께 관람했습니다.',
    note: '완료된 일정입니다. 세부 관람 기록은 단체방 공지를 확인해 주세요.',
    infoUrl: '',
    infoLabel: '',
    mapUrl: '',
    completedRow: '7/26 (일) 3부 예배 후 성률 기획전 〈여름을 닮은 우리〉 관람'
  },
  {
    id: 'cubist-evening',
    date: '2026-07-29',
    chip: '식사·관람 19시',
    kind: 'done',
    regular: true,
    venueKind: '전시',
    status: '완료',
    tone: 'done',
    title: '7월 정기관람 ② 〈큐비스트〉 평일 관람',
    dateLabel: '2026. 7. 29. (수)',
    time: '오후 7시 집결·식사 후 관람',
    venue: '여의도 63빌딩 별관 G층(지하) 고메스트리트 입구',
    description: '간단히 식사한 뒤 퐁피두센터 한화의 개관전 〈큐비스트: 시각의 혁신가들〉을 함께 관람합니다.',
    note: '완료된 일정입니다. 문화의날 관람료 14,000원으로 진행했습니다.',
    infoUrl: 'https://www.centrepompidou-hanwha.kr/exhibition/detail?seq=96&status=INACTIVE',
    infoLabel: '공식 전시 정보 보기 →',
    mapUrl: 'https://map.kakao.com/?q=%ED%90%81%ED%94%BC%EB%91%90%EC%84%BC%ED%84%B0%20%ED%95%9C%ED%99%94',
    completedRow: '7/29 (수) 19:00 7월 정기관람 ② 〈큐비스트〉 평일 관람 · 식사 후 퐁피두센터 한화 관람'
  },
  {
    id: 'cubist-morning',
    date: '2026-07-29',
    chip: '오전벙개 10시',
    kind: 'done',
    regular: false,
    venueKind: '전시',
    status: '완료',
    tone: 'done',
    title: '〈큐비스트〉 오전 벙개',
    dateLabel: '2026. 7. 29. (수)',
    time: '오전 10시',
    venue: '퐁피두센터 한화',
    description: '평일 저녁 관람이 어려운 회원을 위한 오전 자율 관람 모임입니다.',
    note: '완료된 일정입니다.',
    infoUrl: 'https://www.centrepompidou-hanwha.kr/exhibition/detail?seq=96&status=INACTIVE',
    infoLabel: '공식 전시 정보 보기 →',
    mapUrl: 'https://map.kakao.com/?q=%ED%90%81%ED%94%BC%EB%91%90%EC%84%BC%ED%84%B0%20%ED%95%9C%ED%99%94',
    completedRow: '7/29 (수) 10:00 〈큐비스트〉 오전 벙개 · 퐁피두센터 한화'
  },
  {
    id: 'gaudi-deadline',
    date: '2026-07-31',
    chip: '가우디 마감',
    kind: 'dead',
    regular: false,
    venueKind: '전시',
    status: '예매 마감',
    tone: 'dead',
    title: '〈가우디: 서울에서 다시 태어나다〉',
    dateLabel: '2026. 7. 31. (금)',
    time: '얼리버드 판매 마감일',
    venue: '신사하우스',
    description: '가우디 서거 100주기를 맞아 원본 작품과 유물, 공식 공인 레플리카로 그의 창작 세계를 살펴보는 전시입니다. 전시는 8월 1일부터 10월 31일까지 열립니다.',
    note: '얼리버드 30% 할인가는 19,000원이며, 실제 예매 가능 여부와 조건은 예매 페이지에서 다시 확인하세요.',
    infoUrl: 'https://feverup.com/m/665616',
    infoLabel: '전시·예매 정보 보기 →',
    mapUrl: 'https://map.kakao.com/?q=%EC%8B%A0%EC%82%AC%ED%95%98%EC%9A%B0%EC%8A%A4',
    completedRow: ''
  },
  {
    id: 'classic-concert',
    date: '2026-08-15',
    chip: '공연 완료',
    kind: 'done',
    regular: false,
    venueKind: '공연',
    status: '완료',
    tone: 'done',
    title: 'S Classic Week 무료 클래식 공연',
    dateLabel: '2026. 8. 15. (토)',
    time: '오후 2시',
    venue: '세종문화회관 체임버홀',
    description: '제한된 초청 좌석으로 진행한 클래식 공연입니다.',
    note: '참여자 2명으로 관람을 완료했습니다. 개인별 이름은 공개하지 않습니다.',
    infoUrl: '',
    infoLabel: '',
    mapUrl: 'https://map.kakao.com/?q=%EC%84%B8%EC%A2%85%EB%AC%B8%ED%99%94%ED%9A%8C%EA%B4%80%20%EC%B2%B4%EC%9E%84%EB%B2%84%ED%99%80',
    completedRow: '8/15 (토) 14:00 무료 클래식 공연 · 세종문화회관 체임버홀'
  },
  {
    id: 'odyssey-movie',
    date: '2026-08-16',
    chip: '영화 완료',
    kind: 'done',
    regular: false,
    venueKind: '영화',
    status: '완료 · 영화 모임',
    tone: 'done',
    title: '영화 《오디세이》 관람',
    dateLabel: '2026. 8. 16. (일)',
    time: '오후 5시 집결 · 오후 5시 30분 회차 · 상영관 안내 종료 오후 8시 32분',
    venue: '영등포타임스퀘어 IMAX · 영등포구 영중로 15',
    description: '2026년 2차 정기관람 영화 모임으로 영화 러닝타임은 172분입니다.',
    note: '관람비는 2만원이며 관람 후 저녁식사와 티타임까지 완료했습니다.',
    infoUrl: '',
    infoLabel: '',
    mapUrl: 'https://map.kakao.com/?q=%EC%98%81%EB%93%B1%ED%8F%AC%ED%83%80%EC%9E%84%EC%8A%A4%ED%80%98%EC%96%B4%20IMAX',
    completedRow: '8/16 (일) 17:00 영화 《오디세이》 관람 · 영등포타임스퀘어 IMAX'
  },
  // 다녀왔다 — 2026-08-23 에 운영자가 완료로 옮겼다.
  // 주석은 반드시 이 자리(덩어리 밖)에 둔다. id…status 사이에 끼우면
  // validate-meetup-taxonomy.mjs 의 정규식이 이 모임을 통째로 못 읽는다.
  {
    id: 'history-museum',
    date: '2026-08-22',
    chip: '관람 완료',
    kind: 'done',
    regular: true,
    venueKind: '박물관',
    status: '공식 정기관람',
    tone: 'official',
    title: '8월 정기관람 · 서울역사박물관',
    dateLabel: '2026. 8. 22. (토)',
    time: '오후 2시 50분 집결 · 오후 3시~5시 30분 일정',
    venue: '서울역사박물관 앞 · 종로구 새문안로 55',
    description: '오후 3시~4시 30분 박물관 관람 후 오후 4시 30분~5시 30분 1층 파스쿠찌에서 티타임과 퀴즈를 진행합니다.',
    note: '11명이 참석해 공식 정기관람을 완료했습니다. 개인별 이름은 공개하지 않습니다.',
    infoUrl: 'https://museum.seoul.go.kr/www/guide/vis/infomation.jsp?sso=ok',
    infoLabel: '박물관 관람 안내 보기 →',
    mapUrl: 'https://map.kakao.com/?q=%EC%84%9C%EC%9A%B8%EC%97%AD%EC%82%AC%EB%B0%95%EB%AC%BC%EA%B4%80',
    completedRow: '8/22 (토) 14:50 8월 정기관람 · 서울역사박물관 · 참석 11명',
    // 저녁식사 장소를 정한 설문. 이 모임 날짜가 지나면 설문 화면이 그것을 「지난 설문」 으로 옮긴다.
    surveyIds: ['5e97b1a0-0000-4000-8000-000000000902']
  },
  // 다녀왔다 — 2026-08-30 에 완료로 옮겼다. 8월 29일 관람일이 지났다.
  // 주석은 반드시 이 자리(덩어리 밖)에 둔다. id…status 사이에 끼우면
  // validate-meetup-taxonomy.mjs 의 정규식이 이 모임을 통째로 못 읽는다.
  {
    id: 'gaudi-visit',
    date: '2026-08-29',
    chip: '관람 완료',
    kind: 'done',
    regular: false,
    venueKind: '전시',
    status: '완료',
    tone: 'done',
    title: '가우디 서울전 관람',
    dateLabel: '2026. 8. 29. (토)',
    // **집결하지 않았다.** 운영자가 2026-08-27 에 개별 참석으로 정했다.
    // 그래서 「시간 확인 중」 이 아니었고, 완료 줄에도 **참석 인원이 없다** —
    // 모이지 않았으니 셀 자리가 없었다. 다른 완료 모임이 「참석 11명」 을 적는 그 자리에
    // 「개별 참석」 이라고 적어, 빠뜨린 것이 아니라 없는 것임을 밝힌다.
    time: '개별 관람',
    venue: '신사하우스 · 신사동',
    description: '가우디 서거 100주기를 맞아 원본 작품과 유물, 공식 공인 레플리카로 그의 창작 세계를 살펴보는 전시입니다.',
    // 「각자 다녀오셔도 된다」 고 권하는 문장이라 휴관일을 함께 적는다.
    // 2026-09-03 에 공식 예매 페이지(feverup.com/m/665616)에서 확인했다 —
    // 기간 8/1~10/31, **추석 당일 9/25 휴관**. 2026년 추석 연휴는 9/24(목)~9/26(토)라
    // 회원이 각자 다녀오기 좋은 날이고, 모르면 헛걸음한다.
    note: '개별 참석으로 진행해 따로 집결하지 않았고, 그래서 참석 인원은 따로 세지 않았습니다. '
      + '전시는 10월 31일까지 열려 있으니 아직 못 가신 분은 각자 편한 때에 다녀오셔도 됩니다. '
      + '추석 당일(9/25)은 휴관입니다.',
    infoUrl: 'https://feverup.com/m/665616',
    infoLabel: '전시·예매 정보 보기 →',
    mapUrl: 'https://map.kakao.com/?q=%EC%8B%A0%EC%82%AC%ED%95%98%EC%9A%B0%EC%8A%A4',
    completedRow: '8/29 (토) 가우디 서울전 관람 · 신사하우스 · 개별 참석'
  },
  {
    id: 'today-garden-visit',
    date: '2026-09-01',
    chip: '관람 완료',
    kind: 'done',
    regular: false,
    venueKind: '전시',
    status: '완료',
    tone: 'done',
    title: '조은 《오늘의 정원》 수시 관람',
    dateLabel: '2026. 9. 1. (화)',
    time: '오후 2시',
    venue: '그라운드시소 이스트 · 2층 매표소 앞',
    // 9월 관람 전시 투표에서 공동 2위였다(5표 · 202608240001b_september_poll.sql:73).
    // 1위 서도호는 정기관람(9/19)으로 가고, 2위 둘은 따로 벙개로 보기로 했다 —
    // 그 가운데 이쪽이 평일에 먼저 이뤄졌다. 나머지 하나(스페인)는 아래 TENTATIVE 에 있다.
    // '정기관람' 이라는 낱말을 쓰지 않는다 — 분류 검사가 이 필드도 읽어서,
    // 그 글자가 있으면 regular 가 true 여야 한다고 잡는다. 이 모임은 수시다.
    description: '9월 관람 전시 투표에서 공동 2위에 오른 전시입니다. 1위작은 9월 공식 모임이 되었고, '
      + '2위작 둘은 따로 벙개로 보기로 해 그 가운데 하나를 평일에 다녀왔습니다.',
    note: '사전 예매 후 관람을 마쳤습니다. 개인별 이름은 공개하지 않습니다.',
    // infoUrl 을 비워 둔다. 예매 링크 후보가 하나 있었으나 그것이 이 전시의
    // 예매 페이지인지 확인하지 못했다 — **확인 안 된 링크는 없는 것보다 나쁘다.**
    infoUrl: '',
    infoLabel: '',
    mapUrl: 'https://map.kakao.com/?q=%EA%B7%B8%EB%9D%BC%EC%9A%B4%EB%93%9C%EC%8B%9C%EC%86%8C%20%EC%9D%B4%EC%8A%A4%ED%8A%B8',
    completedRow: '9/1 (화) 14:00 조은 《오늘의 정원》 관람 · 그라운드시소 이스트'
  },
  {
    id: 'carmen-membership',
    date: '2026-09-12',
    chip: '카르멘 17:00',
    kind: 'conf',
    regular: false,
    venueKind: '공연',
    status: '확정 · 초대권 2매',   // 지나면 화면은 「완료」 로 보인다 (shownStatus)
    tone: 'conf',
    title: '예술의전당 회원음악회 · 《카르멘》 하이라이트',
    dateLabel: '2026. 9. 12. (토)',
    time: '오후 5시 · 90분 · 인터미션 없음',
    venue: '예술의전당 콘서트홀',
    description: '경기필하모닉오케스트라와 성악가들이 비제의 오페라 《카르멘》 주요 장면을 들려주는 전석 초대 공연입니다.',
    // 단체 관람이 아니다. 회원음악회 초대권 두 장이 나서 쓸 사람을 정한 건이고,
    // 표를 내놓은 분은 가지 않는다. 9월 **공식** 모임은 9/19 서도호전이다.
    // 톡방 원문(2026-08-28)에서 전달은 「다음 주 중 연락」 으로 예고만 됐고
    // 그 뒤 확인 글이 없어, 「완료」 가 아니라 「정해졌다」 로 적는다.
    note: '완료된 일정입니다. 동호회 단체 일정이 아니라 초대권 2매로 간 개인 참석 건이었습니다. 개인별 이름은 공개하지 않습니다.',
    infoUrl: 'https://www.sac.or.kr/site/main/show/show_view?SN=74019',
    infoLabel: '공식 공연 정보 보기 →',
    mapUrl: 'https://map.kakao.com/?q=%EC%98%88%EC%88%A0%EC%9D%98%EC%A0%84%EB%8B%B9%20%EC%BD%98%EC%84%9C%ED%8A%B8%ED%99%80',
    completedRow: '9/12 (토) 17:00 예술의전당 회원음악회 《카르멘》 하이라이트 · 콘서트홀 (개인 참석)'
  },
  {
    id: 'september-regular',
    date: '2026-09-19',
    chip: '서도호 16:00',
    kind: 'conf',
    regular: true,
    venueKind: '전시',
    status: '공식 정기관람',
    tone: 'official',
    title: '9월 정기관람 · 《서도호》',
    eventIds: ['0e717256-4c9c-48de-96d0-485e789d9ea2'],
    dateLabel: '2026. 9. 19. (토)',
    /**
     * 토요일이라 저녁 관람이 가능하다. 서울관은 **수·토만 21시까지** 열고
     * 나머지 요일은 18시에 닫는다 — 다른 요일을 골랐으면 이 시간표가 성립하지 않는다.
     * 관람일 투표가 토요일로 몰린 것과 맞물린 결과다.
     *
     * **집결을 15:50, 관람을 16시로 당겼다 (2026-09-10 운영자 결정).** 투표 항목은
     * 「17-18관람」 이었는데 미술관이 회차 입장이라 **16시 회차를 예매한 회원**이 있었다
     * (정리봇 9/1~9/7). 17시 집결이면 그분들과 어긋나므로 16시 회차에 맞춰 10분 전에
     * 모이고, 식사 시간(18시)은 투표대로 둔다 — 관람이 두 시간이 되는 셈인데,
     * 전시실이 넓어 60분은 빠듯했다. 처음엔 「16:00 집결」 로 적었다가 같은 날 15:50 으로 고쳤다.
     */
    time: '15:50 집결 · 16:00~18:00 관람 · 18:00~ 식사·티타임',
    /**
     * 전시실은 **공식 상세에서 다시 확인했다** (2026-08-29).
     * 보드(app.js)에는 「지하 1층 3·5전시실」 로 적혀 있는데 공식은
     * 3·4·5전시실과 2층 MMCA 스튜디오다. 넓으니 관람 60분이 빠듯할 수 있다.
     */
    venue: '국립현대미술관 서울 · 지하 1층 3·4·5전시실, 2층 MMCA 스튜디오',
    description: '이주와 거주, 개인과 공동체, 공간과 기억을 탐구해 온 설치미술가 서도호의 '
      + '초기작부터 주요작, 진행 중인 프로젝트까지 조망하는 대규모 개인전입니다. '
      + '15시 50분에 모여 16시에 입장해 관람하고, 18시부터 꽃누리들밥 경복궁점에서 저녁 식사와 티타임이 이어집니다.',
    /**
     * **예매 안내를 맨 앞에 둔다.** 이 모임에서 회원이 놓칠 수 있는 것은
     * 집결 시각이 아니라 티켓이다 — 각자 예매해야 하고, 매진되면 못 온다.
     * 신청자 이름은 적지 않는다 (AGENTS.md 「실제 회원 데이터」). **인원도 적지 않는다** —
     * 2026-09-10 운영자 결정. 취합 중인 숫자를 카드에 두면 낡은 채로 남는다(9/3 의 「10명」 이 그랬다).
     */
    /*
     * 「한 아이디로 4매」 와 「양도 금지」 를 넣은 이유 (2026-09-03 공식 안내 재확인).
     *
     * 신청이 10명인데 그 둘을 모르면 한 분이 몰아서 잡으려다 4매에서 막히고,
     * 대신 잡아 준 표는 예약자 본인이 아니라 입장이 거절될 수 있다.
     * 「각자 예매」 라고만 적어 두면 왜 그래야 하는지가 없어 그대로 읽히지 않는다.
     *
     * 식사 장소는 2026-09-09 운영자가 꽃누리들밥 경복궁점으로 정했다. 그전(09-03)에는
     * 「재조정될 수 있습니다」 였다 — 정해진 적이 없는 것과 정해도 바뀔 수 있는 것은 다르다.
     * **인원은 어떤 것도 적지 않는다** — 식사 인원도, 티켓 신청 수도(2026-09-10 운영자 결정).
     * 요약 카드(meetingBrief.ts)도 같은 날 숫자를 전부 뺐다. 인원은 톡방에서 취합한다.
     */
    note: '티켓은 각자 예매하셔야 합니다. 예매는 9월 7일(월)부터 열려 있고 '
      + '매진이 빠르니 아직이면 지금 잡아 주세요 — 16시 회차로 맞추면 함께 들어갑니다. '
      + '한 아이디로 최대 4매까지만 되고, '
      + '관람권 양도는 금지라 예약자 본인이 아니면 입장이 막힐 수 있습니다. '
      + '온라인 예매가 어려우면 현장 선착순 구매도 됩니다. '
      + '관람료는 8,000원입니다. 예매를 마치면 톡방 공지에 댓글로 알려 주세요. '
      + '만 24세 이하·학부생 등은 증빙하면 무료라고 공식 안내에 있으니 해당되면 확인해 보세요. '
      + '관람 뒤 식사·티타임은 꽃누리들밥 경복궁점입니다.',
    infoUrl: 'https://booking.mmca.go.kr/product/ko/performance/548',
    infoLabel: '예매 페이지 열기 →',
    mapUrl: 'https://map.kakao.com/?q=%EA%B5%AD%EB%A6%BD%ED%98%84%EB%8C%80%EB%AF%B8%EC%88%A0%EA%B4%80%20%EC%84%9C%EC%9A%B8',
    completedRow: '',
    // 이 모임을 정한 두 투표 — 전시회(903) 와 관람일정(904). 둘 다 톡방에서 옮겨 온 것이다.
    surveyIds: [
      '5e97b1a0-0000-4000-8000-000000000903',
      '5e97b1a0-0000-4000-8000-000000000904',
    ],
  },
  {
    id: 'gyeongbokgung-night',
    date: '2026-10-02',
    chip: '야간 19시(예매완료)',
    kind: 'conf',
    regular: false,
    venueKind: '박물관',
    status: '확정 · 예매분 한정',
    tone: 'conf',
    title: '경복궁 야간관람',
    dateLabel: '2026. 10. 2. (금)',
    time: '오후 7시~9시 30분 · 입장 마감 오후 8시 30분',
    venue: '경복궁 · 서울 종로구 사직로 161',
    description: '해설사가 동행하는 별빛야행이 아니라, 2026년 하반기 경복궁 야간 자유관람 회차입니다.',
    /*
     * 상태를 「확정 · 예매분 한정」 으로 적은 이유.
     *
     * 동호회 공식 일정으로 공지된 적이 **없다.** 1인 예매 한도가 4매라 그만큼만
     * 미리 잡혔고, 나머지는 각자 예매해야 한다. 그러니 「우리 동호회가 간다」 는
     * 뜻의 그냥 「확정」 은 아니다.
     *
     * 그렇다고 점선(`tent`)으로 두지도 않았다. 확보된 좌석에 대해서는 날짜·시각이
     * 이미 고정돼 있어 「아직 안 정해졌다」 도 사실이 아니기 때문이다.
     *
     * 갈림길은 **표 없는 회원이 현장에 가는 것**을 막는 것이다. 그래서 상태 글자와
     * 아래 note 가 「예매한 표가 있어야 한다」 고 분명히 말한다. 추가 참석은 각자
     * 예매해야 하고 마감이 10/1 이라 그 뒤에는 방법이 없다.
     *
     * `venueKind` 는 '박물관' 이다. '모임' 은 킥오프처럼 볼 것이 없는 자리에 쓰는 값이라,
     * 달별 목록이 「수시 · 모임」 으로 아무것도 말하지 않게 된다. 궁궐 관람은 '박물관' 이 가깝다.
     *
     * 같은 이유로 `chip` 에 **조건**을 함께 적었다. 달력 격자에서 보이는 것은 칩 하나뿐이라
     * 「야간관람 19시」 로 두면 10/2 칸만 본 회원이 표 없이 간다. 칸이 좁아 넷을 다 못 담으므로
     * 「관람」 을 덜어 시각과 조건을 남겼다 — 「야간」 만으로도 무엇인지 읽히고,
     * 제목·시각 전체는 바로 아래 달별 목록과 상세 팝업에 있다.
     * (주석을 `id`~`status` 사이에 끼우지 말 것 — validate-meetup-taxonomy 가
     *  그 일곱 줄을 연속으로 읽어서 모임 하나를 통째로 놓친다.)
     *
     * note 에 「누가 신청했다 밀렸다」 를 적지 않는다 — 이 페이지는 공개고 21명
     * 동아리라 당사자가 자기 얘기로 읽는다. 회원이 **행동할 정보**만 남긴다.
     */
    note: '경복궁 야간 자유관람은 예매한 표가 있어야 입장할 수 있습니다. 미리 확보된 4석은 모두 찼습니다. '
      + '함께 가시려면 10/1까지 각자 예매해 주세요 — 하반기 야간관람 마지막 회차라 미루면 다음이 없습니다. '
      + '관람료는 1인 3,000원이고, 예매자와 일행은 함께 입장해야 합니다. '
      + '집결 장소와 최종 인원은 톡방 공지를 확인해 주세요.',
    // 「1인」 과 「3,000원」 이 줄바꿈에 갈리지 않게 붙인다(\u00a0)
    must: '예매 필수 · 10/1(목) 마감 · 1인\u00a03,000원',
    infoUrl: 'https://royal.khs.go.kr/ROYAL/contents/R403000000.do?id=20260818101010114410&schBcid=notice01&schM=view',
    infoLabel: '공식 야간관람 안내 보기 →',
    mapUrl: 'https://map.kakao.com/?q=%EA%B2%BD%EB%B3%B5%EA%B6%81',
    completedRow: ''
  },
  {
    id: 'deoksugung-walk',
    date: '2026-10-17',
    chip: '덕수궁 16시',
    kind: 'conf',
    regular: false,
    venueKind: '박물관',
    title: '덕수궁·정동길 관람·산책',
    time: '오후 4시~7시 30분 · 시청역 1번 출구 오후 3시 50분 집결',
    venue: '덕수궁 · 서울 중구 세종대로 99',
    description: '16:00~17:30 정동길 일대 관람·산책, 17:30~18:30 저녁 식사, 18:30~19:30 덕수궁 탐방. '
      + '이후 귀가 또는 청계천 걷기는 자율입니다.',
    note: '비가 와도 진행하고, 일정은 현장 상황에 따라 조금 바뀔 수 있습니다. '
      + '덕수궁 입장료는 1,000원이고 현금과 카드 모두 됩니다.',
    // 「입장료」 와 「1,000원」 이 줄바꿈에 갈리지 않게 붙인다( )
    must: '우천 시에도 진행 · 입장료 1,000원',
    infoUrl: 'https://psunggu.github.io/exhibition-club-survey-tour/',
    infoLabel: '현장 가이드 보기 →',
  },
  {
    id: 'october-regular',
    date: '2026-10-24',
    chip: '헐버트 15시',
    kind: 'conf',
    regular: true,
    venueKind: '전시',
    title: '10월 정기관람 · 《고종의 밀사 헐버트, 조선을 담다》',
    eventIds: ['6b9252e9-5bce-4ab6-b1af-3efce63f0be7'],
    time: '오후 3시~5시',
    venue: '함께봄 한옥 · 서울 종로구 효자로7길 10',
    description: '헐버트 박사가 찍고 모은 조선과 대한제국 시대 사진을 보는 전시입니다. '
      + '경복궁역 3번 출구에서 걸어서 약 6분입니다.',
    note: '모이는 곳과 최종 인원은 톡방 공지를 확인해 주세요. 관람료는 무료이고, '
      + '24일은 사진이 바뀐 2차 전시(10월 16일~11월 30일) 기간입니다.',
  },
  {
    id: 'naksan-fortress-walk',
    date: '2026-11-14',
    chip: '한양도성 15시',
    kind: 'conf',
    regular: false,
    venueKind: '박물관',
    title: '성곽에 깃든 시간, 가을을 거닐다 · 한양도성 낙산구간 역사문화 산책',
    time: '오후 3시~4시 30분 · 동대문역(1·4호선) 1번 출구 오후 2시 50분 집결',
    venue: '서울 한양도성 낙산구간 · 흥인지문 → 낙산공원 → 장수마을 → 혜화문(약 2.1km)',
    description: '15:00~15:20 흥인지문 공원에서 한양도성 이야기, 15:20~15:50 낙산 성곽길 탐방, '
      + '15:50~16:10 낙산공원 전망 감상, 16:10~16:30 장수마을 성곽길 · 혜화문 탐방(약 1시간 20분). '
      + '16:30부터 저녁 식사와 친목 교류는 희망자만 함께합니다.',
    // 지도는 걷는 길 전체가 아니라 모이는 곳으로 — venue 글 전체로는 검색이 안 잡힌다
    mapUrl: 'https://map.kakao.com/?q=%EB%8F%99%EB%8C%80%EB%AC%B8%EC%97%AD%201%EB%B2%88%EC%B6%9C%EA%B5%AC',
  },
  // 11/28 「11월 정기 영화관람」 은 교회 설비 호환 문제로 취소돼 뺐다(2026-11-22 정리봇) — 취소된 모임은 달력에 남기지 않는다
  {
    id: 'year-end-party-2026',
    date: '2026-12-13',
    chip: '송년회 17:30',
    kind: 'conf',
    regular: false,
    venueKind: '모임',
    title: '2026 송년회',
    time: '오후 5시 30분~7시 30분',
    venue: '별관 하품',
    description: '함께한 추억을 나누며 감사와 기쁨으로 한 해를 마무리하는 송년회입니다. 순서 — 5:30 행사 소개 · 5:35 올해 활동 돌아보기 · 5:45 퀴즈 및 포상 · 6:05 식사 및 친목 · 6:45 안건 논의 · 7:10 선물 교환 · 7:20 기념촬영 및 정리. 12월 5일 톡방 정산 기준 참석 14명입니다.',
    note: '식사비는 1인 35,000원(참석 14명 기준, 음료 · 일회용품 포함)이고, 케이터링 준비로 입금 뒤에는 취소 · 환불이 어렵습니다. 추가 참석 신청은 12월 6일(주일)까지 톡방에서 받습니다. 선물 교환용 작은 선물(집에 안 쓰는 물품도 가능)을 준비해 주세요.',
    must: '1인 35,000원 · 입금 뒤 환불 어려움 · 선물 준비',
    // 교회 안 장소라 지도 링크를 달지 않는다. 참석 명단은 싣지 않는다(실명) — 인원만 적는다
    mapUrl: '',
  }
])

/**
 * **날짜가 아직 안 정해진 것.**
 *
 * AGENTS.md 가 정해 둔 규칙이다 — 날짜가 확정되지 않은 것은 「조율 중 · 미정」 에만 두고,
 * 확정된 뒤에 「다가오는 확정 모임」 과 달력에 함께 넣는다.
 * 옛 페이지(app/public/notice.html)에는 그 절이 있었는데 이식하면서 빠졌다.
 * 범례에는 `tent`(모집중 · 미정)가 남아 있는데 정작 그것을 보여 줄 목록이 없었다.
 *
 * ── 일부러 `date` 를 두지 않는다 ───────────────────────────
 * Meetup 으로 만들면 달력이 그 날짜 칸에 칩을 얹는다 —
 * **아직 안 정해진 것을 정해진 것처럼 칠하게 된다.** 자료 모양에서부터 막는다.
 * 후보 날짜는 `candidates` 에 두되 달력에는 안 칠하고, 글로만 적는다.
 *
 * ── 상태를 글로 적지 않는다 ────────────────────────────────
 * 「투표 중입니다」 같은 말은 손으로 적는 순간부터 낡는다. 투표가 끝나도 그 줄은 그대로다.
 * 살아 있는 상태(진행 중 · N명 / 마감)는 달력 위쪽 「설문 참여하기」 카드가
 * DB 에서 읽어 말한다. 여기에는 **변하지 않는 사실**만 적는다.
 */
export type Tentative = {
  id: string
  /** 왼쪽 딱지. 무엇이 미정인지 한 낱말로 */
  tag: string
  /** 한 줄 설명. 변하지 않는 사실만 적는다 */
  text: string
  /** 후보 날짜(ISO). 달력에는 안 칠한다 — 다 지났는지 검사가 보는 데 쓴다 */
  candidates: string[]
  /** 이 일정을 정하는 설문이 있으면 그 화면으로 가는 길 */
  surveyRoute?: string
}

/**
 * 9월 정기관람이 확정 공지되면서(《서도호》 · 9월 19일 토요일) 여기 있던 줄이
 * `MEETUPS` 의 `september-regular` 로 올라갔다. 규칙대로다 —
 * 날짜가 정해지기 전에는 여기, 정해지면 달력과 「다가오는 확정 모임」.
 *
 * 비어 있어도 화면은 절을 지우지 않는다. Calendar.tsx 가
 * 「지금 조율 중인 일정이 없습니다」 라고 적는다 —
 * 「없는 것」 과 「그런 칸이 아예 없는 것」 은 다르기 때문이다.
 * (2026-08-29 부터 2026-09-03 까지 실제로 비어 있었다.)
 */
export const TENTATIVE: Tentative[] = [
  /*
   * **스페인전은 여기서 뺐다** (2026-09-05).
   *
   * 9월 관람 전시 투표 공동 2위였고 「따로 벙개로 올리겠다」 고 예고됐지만,
   * 운영자가 **동호회 일정으로 잡지 않고 각자 보는 것**으로 정했다.
   * 그러면 「조율 중 · 미정」 에 둘 수 없다 — 그 절은 **날짜를 맞추는 중**인 것을
   * 담는 자리고, 조율할 것이 없는 줄을 거기 두면 회원이 기다리게 된다.
   *
   * 전시 자체는 **보드에 있다** — 《스페인 미술 500년》, 예술의전당 한가람디자인미술관,
   * 2026-09-22 ~ 2027-01-20. 보고 싶은 사람은 거기서 찾는다.
   *
   * 동호회 일정으로 잡기로 바뀌면 날짜와 함께 MEETUPS 로 넣는다.
   */
]

/** 완료 목록에만 있고 달력 칩이 없는 것 */
export const EXTRA_COMPLETED: { date: string; text: string }[] = []

/** 완료된 모임은 며칠까지 목록 맨 위에 남기나 (notice.js 의 COMPLETED_VISIBLE_DAYS) */
export const COMPLETED_VISIBLE_DAYS = 3

/**
 * **관람일이 지나면 완료다 — 손으로 옮기지 않는다.**
 *
 * 예전에는 모임이 끝날 때마다 사람이 `kind` 를 'conf' → 'done' 으로 바꾸고
 * `completedRow` 를 적어야 했다. 잊으면 그 모임은 **완료 목록에도 예정 목록에도
 * 없이 조용히 사라졌다** — 검사기가 14일 뒤에야 빨간불로 알려 줬다.
 *
 * 날짜는 이미 자료에 있다. 거기서 뽑으면 잊을 일이 없다.
 *
 * `dead` 는 제외한다 — 예매 마감일 같은 줄이라 **다녀올 것이 없다.**
 * `today` 를 인자로 받는 이유는 `monthsToShow` 와 같다.
 */
export function isDone(m: Meetup, today: string): boolean {
  if (m.kind === 'dead' || m.kind === 'tent') return false
  return m.kind === 'done' || m.date < today
}

/** 지난 모임에서 함께 본 보드 전시의 id — 보드가 목록에서 뺀다(`eventIds`). */
export function visitedEventIds(today: string): Set<string> {
  return new Set(MEETUPS.filter((m) => isDone(m, today)).flatMap((m) => m.eventIds ?? []))
}

/**
 * 화면이 쓸 갈래. **지난 `conf` 는 `done` 으로 보인다** — 달력 칩 색이 따라온다.
 * 자료의 `kind` 는 그대로 둔다. 고쳐 쓰면 「손으로 적은 것」 과 「날짜에서 나온 것」 이
 * 섞여, 다음에 읽는 사람이 어느 쪽인지 알 수 없게 된다.
 */
export function shownKind(m: Meetup, today: string): Meetup['kind'] {
  return isDone(m, today) ? 'done' : m.kind
}

/**
 * 화면이 쓸 상태 글자와 색. **관람일이 지나면 「완료」 다** — 자료에 「확정 · 초대권 2매」 라
 * 적혀 있어도 그렇다. 2026-09-17 에 9/12 공연이 닷새 지나도록 목록 딱지와 상세 창이
 * 「확정」 으로 남아 있었다. 칩 색(`shownKind`)은 이미 날짜를 따르는데 글자만 자료를 따랐다.
 */
export function shownStatus(m: Meetup, today: string): { status: string; tone: string } {
  return shownKind(m, today) === 'done' ? { status: '완료', tone: 'done' } : { status: m.status, tone: m.tone }
}

export type YearMonth = { year: number; month: number }

/**
 * 달 하나를 정수 하나로 — 해가 바뀌어도 `+1` 이 다음 달이 된다.
 * 12월(2026-12 → 24323) 다음이 1월(2027-01 → 24324)이다.
 */
const monthIndex = (year: number, month: number) => year * 12 + (month - 1)
const fromIndex = (i: number): YearMonth => ({ year: Math.floor(i / 12), month: (i % 12) + 1 })
const indexOfDate = (date: string) => monthIndex(Number(date.slice(0, 4)), Number(date.slice(5, 7)))

/**
 * **펼쳐 보이는 달 — 오늘에서 뽑는다. 손으로 적지 않는다.**
 *
 * ── 왜 자동인가 ────────────────────────────────────────────
 * 2026-08-31 까지 `MONTHS` 가 손으로 박혀 있었다. 그래서 9월이 되었는데 제목이
 * 「8 · 9월」 로 남아 #111 에서 손으로 밀었고, 10월 모임이 생기자 #112 에서 또 밀었다.
 * **손으로 미는 한 매달 같은 커밋을 반복한다.** 「완료된 모임」 목록은 이미 날짜에서
 * 뽑아 자동으로 도니, 격자도 같은 자리에서 뽑는다.
 *
 * ── 규칙 ───────────────────────────────────────────────────
 * 이번 달부터 **다음 달까지**가 기본이다. 다만 그보다 뒤에 잡힌 모임이 있으면
 * 거기까지 이어서 편다 — 안 그러면 **확정된 모임이 어느 격자에도 없는** 달이 생긴다.
 * (실제로 그럴 뻔했다: 8월에 10/2 경복궁이 잡혔는데 「이번·다음」 만 펴면 10월이 없다.)
 * 중간 달을 건너뛰지 않고 이어 펴는 것은, 빈 달 하나 아끼자고 격자가 9월 · 11월처럼
 * 띄엄띄엄 서면 그게 더 읽기 어렵기 때문이다.
 *
 * 화면 제목(`App.tsx` 의 `monthsLabel`)도 이 값에서 나오므로 함께 따라온다.
 *
 * `today` 를 인자로 받는다 — 화면은 `seoulToday()` 를 넘기고, 검사는 시계를 묶어
 * 같은 값을 넘긴다(`scripts/frozen-clock.mjs`). 함수 안에서 `new Date()` 를 부르면
 * 그 두 길이 갈라진다.
 */
export function monthsToShow(today: string, meetups: Meetup[] = MEETUPS): YearMonth[] {
  const start = indexOfDate(today)
  if (!Number.isFinite(start)) return []
  let end = start + 1
  for (const m of meetups) {
    if (m.date < today) continue
    const i = indexOfDate(m.date)
    if (Number.isFinite(i) && i > end) end = i
  }
  const out: YearMonth[] = []
  for (let i = start; i <= end; i += 1) out.push(fromIndex(i))
  return out
}

/**
 * **접어 두는 지난 달 — 모임이 있었던 달만.**
 *
 * 이번 달보다 앞이면서 모임이 하나라도 있는 달을 오래된 것부터 늘어놓는다.
 * 아무 일도 없던 달을 접어 두는 것은 열어도 빈 격자라 뜻이 없다.
 * 「완료 일정 달력」 이 이 목록을 읽는다.
 */
export function pastMonthsToShow(today: string, meetups: Meetup[] = MEETUPS): YearMonth[] {
  const start = indexOfDate(today)
  if (!Number.isFinite(start)) return []
  const seen = new Set<number>()
  for (const m of meetups) {
    const i = indexOfDate(m.date)
    if (Number.isFinite(i) && i < start) seen.add(i)
  }
  return [...seen].sort((a, b) => a - b).map(fromIndex)
}
