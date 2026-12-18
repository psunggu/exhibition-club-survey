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
    bookingRate: 72.3,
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
    bookingRate: 21.7,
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
    bookingRate: 0.9,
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
    id: 'movie-20268441',
    movieCode: '20268441',
    bookingRank: 4,
    bookingRate: 0.9,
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
    id: 'movie-20267725',
    movieCode: '20267725',
    bookingRank: 5,
    bookingRate: 0.6,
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
    id: 'movie-20268264',
    movieCode: '20268264',
    bookingRank: 6,
    bookingRate: 0.4,
    title: '임영웅ㅣ아임 히어로 더 스타디움 2',
    releaseStatus: '상영 중',
    releaseDate: '2026-11-18',
    runtime: 144,
    genre: '공연',
    ageRating: '전체 관람가',
    director: '송두선, 오윤동',
    cast: '임영웅',
    summary: '임영웅과 영웅시대가 함께 걸어온 10년을 기념하는 특별한 축제! 콘서트 누적 관객 100만 명 돌파라는 기념비적인 기록과 스타디움의 뜨거운 열기를 대형 스크린과 풍성한 사운드로 생생하게 담아낸 공연 실황 영화.',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20268264',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x192/thn_ea18d0d1de8840719bdb8e2a2184ccf6.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_2bed968b08774a24b546a7222fd40462.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_254a333d758a4ddbbedcf6f5b5506417.JPG', 'https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_99a3959bdf2f497d913b3c0e47e087cd.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_089d4cc963c343f2a3ae034f647c2fa9.jpg']
  },
  {
    id: 'movie-20268451',
    movieCode: '20268451',
    bookingRank: 7,
    bookingRate: 0.3,
    title: '유 캔 씨 에브리씽',
    releaseStatus: '상영 중',
    releaseDate: '2026-12-09',
    runtime: 174,
    genre: '다큐멘터리',
    ageRating: '15세 이상 관람가',
    director: '네이선 필더, 랜스 오펜하임',
    cast: '',
    summary: '실리콘밸리의 혁신적인 기업가에서 전 세계를 속인 희대의 사기꾼으로 전락한 엘리자베스 홈즈가 교도소 입소를 34일 앞두고 다큐멘터리 제작진을 집으로 초대하면서 시작된 3년간의 기록을 담은 다큐멘터리',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20268451',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x192/thn_1ec75912bdf44d029cb2b9aca4fe6817.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_8f3d8dc29f204af0ab3244235765121a.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_8fb0c694edd64f76a8028eecb73a4df0.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_755c7be59efc42399768c8d342ecbd08.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_2ed4dde56f224f02804066b56b5aac8e.jpg']
  },
  {
    id: 'movie-20267848',
    movieCode: '20267848',
    bookingRank: 8,
    bookingRate: 0.3,
    title: '아기상어 크리스마스 스페셜: 산타 선발 대회',
    releaseStatus: '상영 중',
    releaseDate: '2026-12-05',
    runtime: 50,
    genre: '애니메이션',
    ageRating: '전체 관람가',
    director: '변희선',
    cast: '강은애(아기상어), 정재헌(윌리엄), 전태열(도둑아기상어)',
    summary: '크리스마스를 앞두고 바닷속 산타 선발 대회가 열렸어요.',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20267848',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x192/thn_4b4461ed5aab43c5b947266406fa7333.png',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_f8623bcdcd434dfda5f22e7f1e4b89cb.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_24002b441c5d44b6b86925a76385068d.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_9d3a3bd3b1454d178eb683cc67adb79c.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_9b5dedcc3f944cd28eb09e297ffd3c2a.jpg']
  },
  {
    id: 'movie-20261807',
    movieCode: '20261807',
    bookingRank: 9,
    bookingRate: 0.3,
    title: '극장판 치이카와: 인어 섬의 비밀',
    releaseStatus: '상영 중',
    releaseDate: '2026-09-30',
    runtime: 98,
    genre: '애니메이션',
    ageRating: '전체 관람가',
    director: '오이카와 케이',
    cast: '아오키 하루카(치이카와), 타나카 마코토(하치와레), 오자와 아리(우사기)',
    summary: '어느 날, 광장에서 쉬고 있던 치이카와와 가르마 앞에 얼굴에 전단지를 붙인 토끼가 나타난다. 그곳엔 “특별한 섬으로의 초대”라는 글귀가 적혀 있는데...',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20261807',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/08/thumb_x192/thn_9ea8c9b1c2c04a9dbd6c6d34e58456e8.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/08/thumb_x132/thn_ebda070f5cf34a8190aaea20d5ed8089.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/08/thumb_x132/thn_501b2448fd414516b1e330bd0a54a27b.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/08/thumb_x132/thn_9db22f7f47254f92b6f0599d8a67bcad.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/08/thumb_x132/thn_dca092c59d3743e995f038a1e47d1d9b.jpg']
  },
  {
    id: 'movie-20247221',
    movieCode: '20247221',
    bookingRank: 10,
    bookingRate: 0.2,
    title: '폭설',
    releaseStatus: '상영 중',
    releaseDate: '2026-11-18',
    runtime: 88,
    genre: '미스터리, 드라마',
    ageRating: '15세 이상 관람가',
    director: '박선우, 홍의정',
    cast: '김윤석(갑수), 구교환(현택), 박수영(최경위)',
    summary: '“눈 설(雪) 까마귀 오(烏). 여기가 어떤 곳인지도 모르고 왔어?” 퇴직을 하루 앞둔 역장 갑수는 마지막 열차를 통과시키고 평생을 지켜오던 설오역을 떠날 준비를 한다.',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20247221',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x192/thn_8ed53ead23da41928fa4776418c1e2c9.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_913e20aedf5948e091927a379c7785f0.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_1fee6fb36446431b8a3f946b98409c6d.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_41e5e1abb28248c7811e811afbac9ea2.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_2ce55f289fe14be6b9bf7241de363896.jpg']
  }
]

/** 순위 기준 시각. 화면에 그대로 보여 준다 — 언제 것인지 모르면 못 믿는다. */
export const MOVIE_RANKING_UPDATED_AT = '2026.12.19 05:00'
export const MOVIE_RANKING_SOURCE_URL = 'https://www.kobis.or.kr/kobis/business/stat/boxs/findRealTicketList.do?allMovieYn=Y&dmlMode=search&loadEnd=0'
export const MOVIE_BOOKING_URL = 'https://cgv.co.kr/cnm/cgvChart/movieChart'
