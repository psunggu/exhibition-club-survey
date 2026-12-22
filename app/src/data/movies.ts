/**
 * 실시간 영화 예매 순위. **scripts/update-movies.mjs 가 KOBIS 에서 받아 쓴다.**
 * 손으로 고쳐도 되지만 다음 갱신 때 덮인다 — 오래 남길 것은 여기 적지 않는다.
 *
 *   node scripts/update-movies.mjs
 *
 * **이건 events 가 아니다.** 전시·공연과 모양이 완전히 다르다 —
 * 예매율 · 상영시간 · 관람등급 · 감독 · 출연 · 포스터 · 스틸컷. KOBIS 예매율 순위이고
 * `public.events` 에 넣을 것이 아니다.
 *
 * 거르지 않는다. 순위대로 싣고 볼지 말지는 회원이 판단한다 (AGENTS.md).
 */

export type Movie = {
  id: string
  movieCode: string
  bookingRank: number
  bookingRate: number
  title: string
  releaseStatus: string
  releaseDate: string
  runtime: number
  genre: string
  ageRating: string
  director: string
  /** 출연 — 앞의 셋. 없으면 빈 값 */
  cast: string
  summary: string
  infoUrl: string
  /** 대표 포스터 썸네일(KOBIS, 가로 192px). 없으면 빈 값 — 화면은 포스터 칸을 비운다 */
  posterUrl: string
  /** 스틸컷 썸네일 넷까지(KOBIS). 「자세히 보기」 안에 */
  stills: string[]
}

export const MOVIES: Movie[] = [
  {
    id: 'movie-20250808',
    movieCode: '20250808',
    bookingRank: 1,
    bookingRate: 55.9,
    title: '어벤져스: 둠스데이',
    releaseStatus: '상영 중',
    releaseDate: '2026-12-16',
    runtime: 149,
    genre: '액션, 어드벤처, SF',
    ageRating: '12세 이상 관람가',
    director: '안소니 루소, 조 루소',
    cast: '로버트 다우니 주니어, 크리스 에반스, 크리스 헴스워스',
    summary: '모든 세계를 파멸로 몰아넣을 ‘닥터 둠’VS 이에 맞서는 새로운 ‘어벤져스’ 2026년 최고의 시네마틱 이벤트, 역대급 흥행 시리즈의 귀환 천재 과학자 ‘빅터’에서 세상을 위협하는 절대적 존재로 거듭난 ‘닥터 둠’.',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20250808',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/12/thumb_x192/thn_16b5b080e46145a1b87c5924e165c87b.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_dc7c92cddef3464488db7c032168c0eb.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_f0979c7c55454a0b8847780904d58961.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_09bdeee631eb4540824fc829855361fa.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_7c6997ae8bd8476294e86c451defb658.jpg']
  },
  {
    id: 'movie-20262701',
    movieCode: '20262701',
    bookingRank: 2,
    bookingRate: 26.7,
    title: '듄: 파트 3',
    releaseStatus: '상영 중',
    releaseDate: '2026-12-16',
    runtime: 150,
    genre: '액션',
    ageRating: '12세 이상 관람가',
    director: '드니 빌뇌브',
    cast: '티모시 샬라메, 젠데이아 콜먼, 제이슨 모모아',
    summary: '전 세계가 기다려온 그 장대한 결말 마침내 황제의 자리에 올라 절대 권력을 쥐게 된 ‘폴’(티모시 샬라메). 그러나 그의 이름으로 시작된 거대한 전쟁은 온 우주를 위험 속으로 몰아넣는다.',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20262701',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/12/thumb_x192/thn_e39408bb332648be88bdeb3b95827149.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_ce56bade1d1d4ebf8f753b060e1422f0.jpeg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_07d2281bcba94918903d3ef7d1fc1935.jpeg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_32c338f957fa40858824e60b5a8555c7.jpeg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_3563a2afeb774934a6906508b277a4fa.jpeg']
  },
  {
    id: 'movie-20240822',
    movieCode: '20240822',
    bookingRank: 3,
    bookingRate: 2.7,
    title: '실연당한 사람들을 위한 일곱 시 조찬모임',
    releaseStatus: '개봉 예정',
    releaseDate: '2026-12-30',
    runtime: 106,
    genre: '드라마',
    ageRating: '15세 이상 관람가',
    director: '임선애',
    cast: '배수지, 이진욱, 유지태',
    summary: '아침 일곱 시, 헤어짐의 상처를 가진 사람들을 위한 조찬모임에 사강과 지훈, 두 사람이 찾아온다. 그리고 우연히 서로의 이별이 담긴 물건을 갖게 된 두 사람.',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20240822',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x192/thn_83ac59b99cba4072a58abb65f4409398.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_2005a93efe4b43baac69044f14f55ff2.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_e3c9d08b12b4416095456181e3791a3a.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_d52e4695d356407aa5937d43c9d4375e.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_2a295fe518494acc8245666823af4a4a.jpg']
  },
  {
    id: 'movie-20264944',
    movieCode: '20264944',
    bookingRank: 4,
    bookingRate: 2.3,
    title: '앵그리버드 3: 버드 아일랜드를 지켜라!',
    releaseStatus: '개봉 예정',
    releaseDate: '2026-12-24',
    runtime: 97,
    genre: '애니메이션',
    ageRating: '전체 관람가',
    director: '존 라이스',
    cast: '제이슨 서디키스, 조시 게드, 에마 마이어스',
    summary: '눈코 뜰 ‘새’ 없는 역대급 미션! 버드 아일랜드를 지키기 위한 기상천외한 모험이 시작된다! 앵그리 히어로에서 삼남매의 아빠가 된 ‘레드’.',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20264944',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/12/thumb_x192/thn_9cc85b05c86a44e9828e3c86946a0fdf.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/07/thumb_x132/thn_bc502525b9fd4cff9aeb1b3cc87892b7.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/07/thumb_x132/thn_f3647db8122146c2932a1784a6608cc3.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/07/thumb_x132/thn_9db799279aa7460ab9682b267d0f4a12.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/07/thumb_x132/thn_bb42e9be03154e2fbd1e64e438c0165a.jpg']
  },
  {
    id: 'movie-20268441',
    movieCode: '20268441',
    bookingRank: 5,
    bookingRate: 2,
    title: '극장판 짱구는 못말려: 기기괴괴! 나의 요괴 바캉스',
    releaseStatus: '상영 중',
    releaseDate: '2026-12-03',
    runtime: 100,
    genre: '애니메이션',
    ageRating: '전체 관람가',
    director: '와타나베 마사키',
    cast: '박영남(짱구), 소연(엄마), 김환진(아빠)',
    summary: '전국 각지에서 기묘한 현상이 목격되며 세상이 떠들썩한 가운데, 방학을 맞은 짱구 가족은 아빠의 고향, 친할아버지 집으로 휴가를 떠난다.',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20268441',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/12/thumb_x192/thn_8f08d2c092224da1874486814a78e84b.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_ae0c1ec96ef0471db12471027a1617bb.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_e332c53b2c4c46cf9a5e7900959a9cd8.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_b9750bec02394e4fafdb67b03be7762c.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_a245115283954f299f0c9071983f9f5c.jpg']
  },
  {
    id: 'movie-20250824',
    movieCode: '20250824',
    bookingRank: 6,
    bookingRate: 1.6,
    title: '고딩형사',
    releaseStatus: '개봉 예정',
    releaseDate: '2027-01-13',
    runtime: 106,
    genre: '코미디',
    ageRating: '15세 이상 관람가',
    director: '양준호',
    cast: '윤경호, 김혜윤, 이서환',
    summary: '의문의 사건을 해결하기 위해 고등학교에 위장 잠입한 형사 ‘희연’. 동안 외모 때문에 억지로 고등학생 행세를 하는 것도 서러운데, 같은 반 아이들 사이에서는 유행에 뒤처져 낄 데 없는 신세가 된다.',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20250824',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/12/thumb_x192/thn_3091518c06384501abb9bbe401b44d35.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_c4a8b4ead91146b89071cf3258a60d6b.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_fa8ab5ba27bc4d6290646a3ceeba4b17.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_131eca075b104994aa2a2114a83332a1.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_f2a07e015c5f4877a13dcff826230cd2.jpg']
  },
  {
    id: 'movie-20267725',
    movieCode: '20267725',
    bookingRank: 7,
    bookingRate: 1.5,
    title: '신병 더 무비: 군병원에 귀신이 산다',
    releaseStatus: '개봉 예정',
    releaseDate: '2026-12-30',
    runtime: 96,
    genre: '공포(호러), 코미디',
    ageRating: '15세 이상 관람가',
    director: '민진기',
    cast: '김민호(박민석), 류경수(유재훈), 유정연(유정연)',
    summary: '“여기가 들어올 때는 걸어서 들어와도 나갈 때는 죽어서 나가는 병원으로 유명한 건 알죠?” 예상치 못한 사고로 달콤한 휴식을 꿈꾸며 군병원에 입원한 신병즈 하지만 그들을 기다린 건 천국이 아닌, 또 다른 지옥이었다.',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20267725',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/12/thumb_x192/thn_6131d64c09f74fedb5d2261d60a76b08.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_ab96fc9d9bbc4a218ba498c8179c8421.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_76e88b2d29104a8db26b8898544e17d7.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_015f40a727704c1da94c35bccc305480.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_e9fba469aabc4bd3bdddac2a387e32d8.jpg']
  },
  {
    id: 'movie-20215830',
    movieCode: '20215830',
    bookingRank: 8,
    bookingRate: 0.8,
    title: '정가네',
    releaseStatus: '개봉 예정',
    releaseDate: '2027-01-13',
    runtime: 110,
    genre: '드라마',
    ageRating: '12세 이상 관람가',
    director: '김지현',
    cast: '류승룡, 박해준, 옹성우',
    summary: '30년간 말 한마디 섞지 않은 호적만 형제인 \'동생 한정\' 무뚝뚝한 형 만수(류승룡)와 \'형 한정\' 까칠한 동생 병수(박해준).',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20215830',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/12/thumb_x192/thn_8bb72e0ed5434ab1be09160a075347df.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/12/thumb_x132/thn_a95f403cfab744f0a7a17a58b22d4d32.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/12/thumb_x132/thn_37dbbc62ebe04001ab8d2bd5ed13d8e5.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/12/thumb_x132/thn_f8902df52fe74c1197f1cab027592c6d.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/12/thumb_x132/thn_bed18215680a4e17befe91e186d0ae9c.jpg']
  },
  {
    id: 'movie-20030404',
    movieCode: '20030404',
    bookingRank: 9,
    bookingRate: 0.7,
    title: '러브 액츄얼리',
    releaseStatus: '상영 중',
    releaseDate: '2013-12-18',
    runtime: 130,
    genre: '멜로/로맨스, 드라마, 코미디',
    ageRating: '15세 이상 관람가',
    director: '리차드 커티스',
    cast: '휴 그랜트(영국 수상), 콜린 퍼스(제이미 베넷), 알란 릭맨(해리 )',
    summary: '크리스마스를 5주 앞둔 런던. 서로 다른 모습으로 찾아온 사랑이 하나둘 이어지기 시작하는데... “크리스마스니까요. 크리스마스엔 진심을 말해야 하잖아요.”',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20030404',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/12/thumb_x192/thn_9e8180287391431fae01f2e53e92ef5e.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_db4e9eaf22904ace8d0abc2942ff53ce.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_4ae5d1e2872e4116bc74d60c835bc2a1.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_8b6eb45cd3064926a28cd90ec717b06f.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_ccfc97ec6ca34e9cb7c67b03a26d79eb.jpg']
  },
  {
    id: 'movie-20268588',
    movieCode: '20268588',
    bookingRank: 10,
    bookingRate: 0.6,
    title: '파더랜드',
    releaseStatus: '상영 중',
    releaseDate: '2026-12-23',
    runtime: 82,
    genre: '드라마',
    ageRating: '15세 이상 관람가',
    director: '파벨 파블리코프스키',
    cast: '산드라 휠러, 한스 지슬러',
    summary: '1949년, 반으로 갈라진 조국, 두 개의 괴테상 노벨문학상을 수상한 대문호 토마스 만 긴 망명 생활을 마치고, 양측 독일에서의 괴테상 수상을 위한 여정을 시작한다 서쪽 프랑크푸르트에서 동쪽 바이마르까지 그의 딸 에…',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20268588',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/12/thumb_x192/thn_25f063dcc0cc4d7c89ecc69a1a6bcb94.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_9260f555bf0f4cdd8e20458a23a472bf.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_a17cb318a88c46c5a04cdf7b43e0cf83.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_2d00de3f02d44b47b5849caef0a0d32d.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_5d0a376015494e3993e4c3fb63066cbd.jpg']
  }
]

/** 순위 기준 시각. 화면에 그대로 보여 준다 — 언제 것인지 모르면 못 믿는다. */
export const MOVIE_RANKING_UPDATED_AT = '2026.12.23 05:09'
export const MOVIE_RANKING_SOURCE_URL = 'https://www.kobis.or.kr/kobis/business/stat/boxs/findRealTicketList.do?allMovieYn=Y&dmlMode=search&loadEnd=0'
export const MOVIE_BOOKING_URL = 'https://cgv.co.kr/cnm/cgvChart/movieChart'
