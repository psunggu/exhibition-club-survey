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
    id: 'movie-20262701',
    movieCode: '20262701',
    bookingRank: 1,
    bookingRate: 41.9,
    title: '듄: 파트 3',
    releaseStatus: '개봉 예정',
    releaseDate: '2026-12-16',
    runtime: 150,
    genre: '액션',
    ageRating: '12세 이상 관람가',
    director: '드니 빌뇌브',
    cast: '티모시 샬라메, 젠데이아 콜먼, 제이슨 모모아',
    summary: '전 세계가 기다려온 그 장대한 결말 마침내 황제의 자리에 올라 절대 권력을 쥐게 된 ‘폴’(티모시 샬라메). 그러나 그의 이름으로 시작된 거대한 전쟁은 온 우주를 위험 속으로 몰아넣는다.',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20262701',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x192/thn_e233c4bd77284dfca043f986c8315a3b.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_ce56bade1d1d4ebf8f753b060e1422f0.jpeg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_07d2281bcba94918903d3ef7d1fc1935.jpeg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_32c338f957fa40858824e60b5a8555c7.jpeg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_3563a2afeb774934a6906508b277a4fa.jpeg']
  },
  {
    id: 'movie-20247221',
    movieCode: '20247221',
    bookingRank: 2,
    bookingRate: 5.4,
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
  },
  {
    id: 'movie-20269088',
    movieCode: '20269088',
    bookingRank: 3,
    bookingRate: 5.4,
    title: '듄: 파트 2 특별판',
    releaseStatus: '상영 중',
    releaseDate: '2026-12-02',
    runtime: 175,
    genre: '액션',
    ageRating: '12세 이상 관람가',
    director: '드니 빌뇌브',
    cast: '티모시 샬라메, 젠데이아 콜먼, 레베카 퍼거슨',
    summary: '황제의 모략으로 멸문한 가문의 유일한 후계자 폴.(티모시 샬라메) 어머니 레이디 제시카(레베카 퍼거슨)와 간신히 목숨만 부지한 채 사막으로 도망친다.',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20269088',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x192/thn_72e5804ffa3b4e99945f453da7ddece9.jpg',
    stills: []
  },
  {
    id: 'movie-20268441',
    movieCode: '20268441',
    bookingRank: 4,
    bookingRate: 4.1,
    title: '극장판 짱구는 못말려: 기기괴괴! 나의 요괴 바캉스',
    releaseStatus: '개봉 예정',
    releaseDate: '2026-12-03',
    runtime: 100,
    genre: '애니메이션',
    ageRating: '전체 관람가',
    director: '와타나베 마사키',
    cast: '박영남(짱구), 소연(엄마), 김환진(아빠)',
    summary: '전국 각지에서 기묘한 현상이 목격되며 세상이 떠들썩한 가운데, 방학을 맞은 짱구 가족은 아빠의 고향, 친할아버지 집으로 휴가를 떠난다.',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20268441',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x192/thn_f85d6420ff89438b915e35822ca42748.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_ae0c1ec96ef0471db12471027a1617bb.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_e332c53b2c4c46cf9a5e7900959a9cd8.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_b9750bec02394e4fafdb67b03be7762c.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_a245115283954f299f0c9071983f9f5c.jpg']
  },
  {
    id: 'movie-20268264',
    movieCode: '20268264',
    bookingRank: 5,
    bookingRate: 4,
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
    id: 'movie-20264836',
    movieCode: '20264836',
    bookingRank: 6,
    bookingRate: 3.3,
    title: '머지않아, 이별입니다',
    releaseStatus: '상영 중',
    releaseDate: '2026-12-02',
    runtime: 124,
    genre: '드라마',
    ageRating: '12세 이상 관람가',
    director: '미키 타카히로',
    cast: '하마베 미나미, 메구로 렌',
    summary: '눈에 보이잖아요, 돌아가신 분의 모습이. 그 능력을 빌려주세요. 오늘도 불합격 통보를 받은 취준생 미소라는 조문을 간 장례식장에서 한 임산부와 눈이 마주친다.',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20264836',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x192/thn_4d1fef9c64a04e3fae5e6613b8b67fdc.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_5985c06ab5304e449b89e31a2e8b2ea9.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_620ac908be4249c09240329db0781c69.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_bd562a320dc54ffaa0039407c34c4c50.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x132/thn_d7b9ee487d624ec4b5a98fad68323172.jpg']
  },
  {
    id: 'movie-20268154',
    movieCode: '20268154',
    bookingRank: 7,
    bookingRate: 3.2,
    title: '러브 와이파이 궁',
    releaseStatus: '상영 중',
    releaseDate: '2026-12-02',
    runtime: 109,
    genre: '멜로/로맨스, 코미디, 판타지',
    ageRating: '12세 이상 관람가',
    director: '사석춘',
    cast: '영훈, 이루다, 김동준',
    summary: '모태솔로 웹툰 작가 \'태풍\' 어느 날 신비한 나전농을 통해 200년 전 조선시대 궁녀 \'소향\'과 스마트폰으로 연결되는 기적 같은 일이 벌어진다!',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20268154',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x192/thn_1f4a59ecef6343d39c2b81058429bd42.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_85eb05375ad749c0a0c5e38b8d1454dc.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_5ede3febd4e64a1f97b6f2a575a48a83.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_387b3561484944089c80329cc635cc9e.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_4bf68f135bd943718de59149892265e4.jpg']
  },
  {
    id: 'movie-20263866',
    movieCode: '20263866',
    bookingRank: 8,
    bookingRate: 2.7,
    title: '인간 초거대 알고리즘: 더 무비',
    releaseStatus: '상영 중',
    releaseDate: '2026-11-25',
    runtime: 129,
    genre: '드라마, 판타지',
    ageRating: '12세 이상 관람가',
    director: '유영의',
    cast: '백서빈(봉황사장), 정성욱(삼촌), 설우인(소유권이전등기소송 판사)',
    summary: '‘소송 진행하겠습니다’ ‘그런데 증거가 없잖아요?’ 도아(박서령)는 시할아버지가 자신의 남편 앞으로 남겨준 봉황버섯가게의 땅을 시이복삼촌이 몽땅 빼앗아 가버려 소송을 시작한다.',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20263866',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x192/thn_7c20d1abe58d4f59bb21c549a798280b.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/05/thumb_x132/thn_f64950e997574dca8eaa7ff0064242eb.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/05/thumb_x132/thn_821c2784c3444119a0d1373eecff3c50.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/05/thumb_x132/thn_e54b528f883f4ead9a15879c01c8ef46.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/07/thumb_x132/thn_194211bc88a249ed84b59b8c54ac2f9a.jpg']
  },
  {
    id: 'movie-20267848',
    movieCode: '20267848',
    bookingRank: 9,
    bookingRate: 2.5,
    title: '아기상어 크리스마스 스페셜: 산타 선발 대회',
    releaseStatus: '개봉 예정',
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
    id: 'movie-20244970',
    movieCode: '20244970',
    bookingRank: 10,
    bookingRate: 2.4,
    title: '슬픈 열대',
    releaseStatus: '상영 중',
    releaseDate: '2026-11-25',
    runtime: 107,
    genre: '액션',
    ageRating: '청소년 관람불가',
    director: '박훈정',
    cast: '이신영(루), 박유림(죠죠), 김명민(사부)',
    summary: '사부의 죽음 이후 슬픈 열대가 피로 물들기 시작했다! 버려진 아이들을 킬러로 키워낸 조직 ‘슬픈 열대’의 절대자 ‘사부’가 살해당했다.',
    infoUrl: 'https://www.kobis.or.kr/kobis/mobile/mast/mvie/searchMovieDtl.do?movieCd=20244970',
    posterUrl: 'https://www.kobis.or.kr/common/mast/movie/2026/11/thumb_x192/thn_4a9aa61846ed404396dc37a687ab6e22.jpg',
    stills: ['https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_8ed32dce71454fc2a9187235153c2699.jpeg', 'https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_8a5bd8385b9d4a649c7693f161208d44.jpeg', 'https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_2d2e1281fa454bc387640f0bf9cef6c6.jpg', 'https://www.kobis.or.kr/common/mast/movie/2026/10/thumb_x132/thn_49bf97f7971040df828b081df7641804.jpg']
  }
]

/** 순위 기준 시각. 화면에 그대로 보여 준다 — 언제 것인지 모르면 못 믿는다. */
export const MOVIE_RANKING_UPDATED_AT = '2026.12.02 05:08'
export const MOVIE_RANKING_SOURCE_URL = 'https://www.kobis.or.kr/kobis/business/stat/boxs/findRealTicketList.do?allMovieYn=Y&dmlMode=search&loadEnd=0'
export const MOVIE_BOOKING_URL = 'https://cgv.co.kr/cnm/cgvChart/movieChart'
