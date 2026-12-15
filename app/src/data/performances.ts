/**
 * 공연 주간 예매 순위. **scripts/shows-from-kopis.mjs 가 쓴다 — 손으로 고치지 않는다.**
 * 출처: (재)예술경영지원센터 공연예술통합전산망(KOPIS, kopis.or.kr) 예매상황판 · 주간 · 총티켓예매액 순.
 *
 * **이건 events 가 아니다.** 영화 순위(movies.ts)와 같은 자리다 — 바깥 집계를 그대로 비춘다.
 * 거르지 않는다. 순위대로 싣고 볼지 말지는 회원이 판단한다(AGENTS.md 「보드」).
 * 포스터는 KOPIS 의 그림 주소를 그대로 부른다(복사해 두지 않는다).
 */

export type ShowGenre = '뮤지컬' | '콘서트' | '클래식' | '무용' | '연극'
export type ShowArea = '서울' | '경기' | '인천'

export type Show = {
  /** KOPIS 공연 id (PF…) */
  id: string
  rank: number
  title: string
  /** ISO 날짜 */
  start: string
  end: string
  venue: string
  /** KOPIS 포스터 파일 이름 — 주소는 showPosterUrl 이 짓는다 */
  poster: string
}

export const SHOWS: Record<ShowArea, Record<ShowGenre, Show[]>> = {
  서울: {
    뮤지컬: [
      { id: 'PF308634', rank: 1, title: '모차르트!', start: '2027-01-16', end: '2027-03-14', venue: '예술의전당 [서울]', poster: 'PF_PF308634_261210_105428.gif' },
      { id: 'PF302015', rank: 2, title: '시카고 [서울]', start: '2026-12-05', end: '2027-03-14', venue: 'LG아트센터 서울', poster: 'PF_PF302015_260929_151431.gif' },
      { id: 'PF300974', rank: 3, title: '두 도시 이야기', start: '2026-11-11', end: '2027-02-08', venue: '광림아트센터', poster: 'PF_PF300974_260915_132402.gif' },
      { id: 'PF302516', rank: 4, title: '레베카 [서울]', start: '2026-11-24', end: '2027-03-14', venue: '충무아트센터', poster: 'PF_PF302516_261006_134804.jpg' },
      { id: 'PF302677', rank: 5, title: '미세스 다웃파이어 [서울]', start: '2026-12-03', end: '2027-02-21', venue: 'GS아트센터', poster: 'PF_PF302677_261007_113759.jpg' },
      { id: 'PF308733', rank: 6, title: '이상한 변호사 우영우', start: '2027-01-17', end: '2027-02-06', venue: '티켓링크 1975 씨어터(구.능동 어린이회관)', poster: 'PF_PF308733_261211_105556.gif' },
      { id: 'PF292160', rank: 7, title: '겨울왕국 [서울]', start: '2026-08-13', end: '2027-03-01', venue: '샤롯데씨어터', poster: 'PF_PF292160_260601_111455.gif' },
      { id: 'PF302842', rank: 8, title: '오페라의 유령 40주년 스페셜 시즌', start: '2026-12-22', end: '2027-02-28', venue: '블루스퀘어', poster: 'PF_PF302842_261008_143949.jpg' },
      { id: 'PF303673', rank: 9, title: '여신님이 보고 계셔 [대학로]', start: '2026-11-24', end: '2027-03-01', venue: '유니플렉스', poster: 'PF_PF303673_261019_104705.gif' },
      { id: 'PF305670', rank: 10, title: '로미오와 줄리엣', start: '2026-12-01', end: '2027-01-31', venue: '한전아트센터', poster: 'PF_PF305670_261106_131225.jpg' },
    ],
    콘서트: [
      { id: 'PF308489', rank: 1, title: 'Stray Kids World Tour: RUN IT SEOUL SPECIAL', start: '2027-01-01', end: '2027-01-02', venue: '고척스카이돔', poster: 'PF_PF308489_261208_134140.gif' },
      { id: 'PF308641', rank: 2, title: 'IDOLiSH7 VISIBLIVE TOUR: 4WARD JOURNEY [서울]', start: '2027-02-13', end: '2027-02-13', venue: '고려대학교 화정체육관', poster: 'PF_PF308641_261210_103443.png' },
      { id: 'PF308488', rank: 3, title: '우리들의 발라드2 전국투어 콘서트 [서울]', start: '2027-01-15', end: '2027-01-17', venue: '장충체육관', poster: 'PF_PF308488_261208_133636.jpg' },
      { id: 'PF308713', rank: 4, title: '서은광 콘서트: LIGHTS ON [서울]', start: '2027-01-02', end: '2027-01-03', venue: '올림픽공원', poster: 'PF_PF308713_261210_162138.gif' },
      { id: 'PF308937', rank: 5, title: 'MONSTA X KIHYUN FAN PARTY, KIKI TOWN: CHRISTMAS TO YOO', start: '2026-12-24', end: '2026-12-24', venue: '연세대학교 대강당', poster: 'PF_PF308937_261214_170119.jpg' },
      { id: 'PF308745', rank: 6, title: 'CRAVITY CHRISTMAS FAN PARTY: Wish Upon A Star', start: '2026-12-25', end: '2026-12-25', venue: '연세대학교 대강당', poster: 'PF_PF308745_261211_125125.jpg' },
      { id: 'PF308876', rank: 7, title: 'THE ORAL CIGARETTES: WHAT\'S GOOD? ASIA in Seoul', start: '2027-04-03', end: '2027-04-03', venue: '예스24 라이브홀 (구. 악스코리아)', poster: 'PF_PF308876_261214_134202.jpg' },
      { id: 'PF308854', rank: 8, title: 'IDID FAN PARTY: PUSH BACK X-MAS', start: '2026-12-26', end: '2026-12-26', venue: '연세대학교 대강당', poster: 'PF_PF308854_261214_125514.png' },
      { id: 'PF308932', rank: 9, title: 'Shinsei Kamattechan (신세이 카맛테쨩) Extra Live: 17세의 처방전 [서울]', start: '2027-02-21', end: '2027-02-21', venue: '예스24 라이브홀 (구. 악스코리아)', poster: 'PF_PF308932_261214_163251.jpg' },
      { id: 'PF308278', rank: 10, title: '무명전설 전국투어 콘서트 [서울 (앵콜) ]', start: '2027-02-20', end: '2027-02-21', venue: '고려대학교 화정체육관', poster: 'PF_PF308278_261207_110138.gif' },
    ],
    클래식: [
      { id: 'PF308003', rank: 1, title: '서울시향 신년 음악회', start: '2027-01-09', end: '2027-01-09', venue: '롯데콘서트홀', poster: 'PF_PF308003_261202_132240.jpg' },
      { id: 'PF307427', rank: 2, title: '조수미 & 빈 요한 슈트라우스 오케스트라 신년음악회 (01.18)', start: '2027-01-18', end: '2027-01-18', venue: '롯데콘서트홀', poster: 'PF_PF307427_261125_132327.jpg' },
      { id: 'PF307306', rank: 3, title: '진격의 거인 오피셜 오케스트라 콘서트: Symphony from Paradis', start: '2027-03-12', end: '2027-03-14', venue: '롯데콘서트홀', poster: 'PF_PF307306_261124_105433.gif' },
      { id: 'PF307020', rank: 4, title: '낭만주의 거장, 차이코프스키 & 라흐마니노프 [서울]', start: '2027-01-10', end: '2027-01-10', venue: '예술의전당 [서울]', poster: 'PF_PF307020_261119_162529.gif' },
      { id: 'PF307150', rank: 5, title: '지브리 & 디즈니 오케스트라 콘서트 (01.01)', start: '2027-01-01', end: '2027-01-01', venue: '롯데콘서트홀', poster: 'PF_PF307150_261123_110357.gif' },
      { id: 'PF303291', rank: 6, title: '지브리 & 디즈니 영화음악 FESTA [서울] (01.02)', start: '2027-01-02', end: '2027-01-02', venue: '롯데콘서트홀', poster: 'PF_PF303291_261014_131734.jpg' },
      { id: 'PF303355', rank: 7, title: '크리스마스 콘서트: 유키 구라모토와 친구들', start: '2026-12-25', end: '2026-12-25', venue: '롯데콘서트홀', poster: 'PF_PF303355_261014_163311.jpg' },
      { id: 'PF306871', rank: 8, title: '필하모닉스 내한공연 [서울 서초] (12.22)', start: '2026-12-22', end: '2026-12-22', venue: '예술의전당 [서울]', poster: 'PF_PF306871_261118_161313.gif' },
      { id: 'PF308531', rank: 9, title: '오르간 오딧세이', start: '2027-08-04', end: '2027-12-15', venue: '롯데콘서트홀', poster: 'PF_PF308531_261209_102841.jpg' },
      { id: 'PF308708', rank: 10, title: '빈 소년 합창단 신년음악회', start: '2027-01-23', end: '2027-01-23', venue: '예술의전당 [서울]', poster: 'PF_PF308708_261210_155553.gif' },
    ],
    무용: [
      { id: 'PF303402', rank: 1, title: '유니버설발레단, 호두까기인형 [서울 종로]', start: '2026-12-17', end: '2026-12-30', venue: '세종문화회관', poster: 'PF_PF303402_261016_101506.gif' },
      { id: 'PF305394', rank: 2, title: '예술의전당 & 국립발레단, 호두까기인형 [서울]', start: '2026-12-11', end: '2026-12-27', venue: '예술의전당 [서울]', poster: 'PF_PF305394_261214_155631.gif' },
      { id: 'PF307015', rank: 3, title: '서울시무용단, 안무가 랩: 늪 & 스노우 볼링', start: '2026-12-10', end: '2026-12-13', venue: '세종문화회관', poster: 'PF_PF307015_261119_160302.png' },
      { id: 'PF303096', rank: 4, title: '호두까기 인형 [서울 광진]', start: '2026-12-11', end: '2026-12-13', venue: '나루아트센터', poster: 'PF_PF303096_261012_185739.gif' },
      { id: 'PF307339', rank: 5, title: '서울시티발레단, 호두까기 인형 [서울 노원]', start: '2026-12-24', end: '2026-12-26', venue: '노원문화예술회관', poster: 'PF_PF307339_261124_132000.gif' },
    ],
    연극: [
      { id: 'PF295977', rank: 1, title: '국립극장, 마당놀이: 춘풍처도 온다', start: '2026-11-27', end: '2027-01-24', venue: '국립극장', poster: 'PF_PF295977_261104_130521.gif' },
      { id: 'PF303133', rank: 2, title: '인트라 무로스 (INTRA MUROS)', start: '2026-11-10', end: '2027-02-14', venue: '충무아트센터', poster: 'PF_PF303133_261013_105306.gif' },
      { id: 'PF307088', rank: 3, title: '꽃의 비밀 [서울 (앵콜) ]', start: '2026-12-11', end: '2027-02-14', venue: '예스24 스테이지(구. DCF대명문화공장)', poster: 'PF_PF307088_261120_135332.jpg' },
      { id: 'PF302924', rank: 4, title: '포쉬 [대학로]', start: '2026-11-03', end: '2027-01-24', venue: '굿씨어터', poster: 'PF_PF302924_261012_131605.jpg' },
      { id: 'PF303908', rank: 5, title: '오픈 더 도어 [대학로]', start: '2026-12-05', end: '2027-03-07', venue: '예스24아트원(구.대학로아트원씨어터)', poster: 'PF_PF303908_261020_142951.jpg' },
      { id: 'PF304403', rank: 6, title: '미안해 아빠 [대학로]', start: '2026-12-09', end: '2027-03-01', venue: '아트하우스', poster: 'PF_PF304403_261202_110733.gif' },
      { id: 'PF304623', rank: 7, title: '리바이벌 (REVIVER)', start: '2026-10-28', end: '2026-11-10', venue: '로드 유미플레이 2', poster: 'PF_PF304623_261030_095257.png' },
      { id: 'PF306732', rank: 8, title: 'WBB: We Borrowed Brokenness [대학로]', start: '2026-12-11', end: '2027-03-07', venue: '링크더스페이스(LINK THE SPACE)', poster: 'PF_PF306732_261117_150807.png' },
      { id: 'PF303036', rank: 9, title: '러브레터 [서울 강남]', start: '2026-11-05', end: '2026-12-27', venue: 'KT&G 상상마당 대치아트홀', poster: 'PF_PF303036_261012_165250.gif' },
      { id: 'PF293705', rank: 10, title: '2호선 세입자 [JS아트홀]', start: '2026-06-10', end: '2026-12-31', venue: 'JS아트홀 (구. 고스트씨어터 구.다소니씨어터)', poster: 'PF_PF293705_260615_130802.gif' },
    ],
  },
  경기: {
    뮤지컬: [
      { id: 'PF308269', rank: 1, title: '캣츠 내한공연 (Musical CATS) [성남]', start: '2027-01-29', end: '2027-01-31', venue: '성남아트센터', poster: 'PF_PF308269_261204_170137.gif' },
      { id: 'PF301001', rank: 2, title: '광화문 연가 [수원]', start: '2027-01-02', end: '2027-01-03', venue: '경기아트센터(구. 경기도문화의전당)', poster: 'PF_PF301001_260915_143727.gif' },
      { id: 'PF299684', rank: 3, title: '빨래 [수원]', start: '2026-12-25', end: '2026-12-27', venue: '경기아트센터(구. 경기도문화의전당)', poster: 'PF_PF299684_260831_111230.gif' },
      { id: 'PF303612', rank: 4, title: '오지게 재밌는 가시나들 [안산]', start: '2026-12-04', end: '2026-12-05', venue: '안산문화예술의전당', poster: 'PF_PF303612_261016_141757.jpg' },
      { id: 'PF307223', rank: 5, title: '반월시즌 송년음악회: 크리스마스 뮤지컬 갈라 [포천]', start: '2026-12-24', end: '2026-12-24', venue: '포천반월아트홀', poster: 'PF_PF307223_261123_144955.gif' },
      { id: 'PF308669', rank: 6, title: '보더랜드: 만주 1919 낭독공연 [고양]', start: '2026-12-20', end: '2026-12-20', venue: '고양아람누리', poster: 'PF_PF308669_261210_132832.jpg' },
      { id: 'PF305737', rank: 7, title: '송년음악회 Ⅱ, 가장 완벽한 엔딩 [하남]', start: '2026-12-26', end: '2026-12-26', venue: '하남문화예술회관', poster: 'PF_PF305737_261109_123809.gif' },
      { id: 'PF303193', rank: 8, title: '오지게 재밌는 가시나들 [과천]', start: '2026-12-11', end: '2026-12-12', venue: '과천시민회관', poster: 'PF_PF303193_261013_141054.gif' },
      { id: 'PF306042', rank: 9, title: '애기봉 [김포]', start: '2026-12-11', end: '2026-12-12', venue: '김포아트홀', poster: 'PF_PF306042_261111_110434.gif' },
      { id: 'PF305395', rank: 10, title: '바둑이와 세리 [용인]', start: '2026-12-19', end: '2026-12-19', venue: '용인문화예술원', poster: 'PF_PF305395_261104_105402.gif' },
    ],
    콘서트: [
      { id: 'PF308767', rank: 1, title: 'KESSOKUBAND ASIA TOUR: To Asia.', start: '2027-05-08', end: '2027-05-08', venue: '킨텍스', poster: 'PF_PF308767_261211_143057.png' },
      { id: 'PF308654', rank: 2, title: '손태진 전국투어 콘서트: Bon Voyage [성남]', start: '2027-02-20', end: '2027-02-21', venue: '성남아트센터', poster: 'PF_PF308654_261210_113610.gif' },
      { id: 'PF308034', rank: 3, title: 'COUNTDOWN FANTASY', start: '2026-12-31', end: '2026-12-31', venue: '킨텍스', poster: 'PF_PF308034_261202_143630.gif' },
      { id: 'PF303493', rank: 4, title: '이찬원 콘서트: 찬스 감사제: 함께여서 찬란했습니다', start: '2026-12-18', end: '2026-12-20', venue: '킨텍스', poster: 'PF_PF303493_261015_151253.jpg' },
      { id: 'PF301028', rank: 5, title: '무명전설 크리스마스 콘서트 [수원 (앵콜) ]', start: '2026-12-25', end: '2026-12-25', venue: '수원컨벤션센터', poster: 'PF_PF301028_260916_104910.gif' },
      { id: 'PF308835', rank: 6, title: '우리들의 발라드2 전국투어 콘서트 [성남]', start: '2027-02-27', end: '2027-02-27', venue: '성남아트센터', poster: 'PF_PF308835_261214_111155.gif' },
      { id: 'PF306699', rank: 7, title: 'FORESTELLA CONCERT, BEYOND: EDGE OF LIGHT [일산]', start: '2026-12-24', end: '2026-12-25', venue: '킨텍스', poster: 'PF_PF306699_261117_134224.jpg' },
      { id: 'PF301332', rank: 8, title: '김건모. 35TH ANNIVERSARY LIVE TOUR [고양]', start: '2026-12-26', end: '2026-12-26', venue: '킨텍스', poster: 'PF_PF301332_260918_143733.jpg' },
      { id: 'PF305145', rank: 9, title: '이승윤 콘서트: 0 [고양]', start: '2026-12-11', end: '2026-12-13', venue: '킨텍스', poster: 'PF_PF305145_261102_162104.gif' },
      { id: 'PF301394', rank: 10, title: 'GUMMY Tour Concert: LOVE [용인]', start: '2027-01-09', end: '2027-01-10', venue: '용인포은아트홀', poster: 'PF_PF301394_260921_130122.gif' },
    ],
    클래식: [
      { id: 'PF304242', rank: 1, title: '조수미 세계무대 데뷔 40주년 기념공연: Continuum [고양]', start: '2026-12-30', end: '2026-12-30', venue: '고양아람누리', poster: 'PF_PF304242_261023_101508.gif' },
      { id: 'PF307524', rank: 2, title: 'MelON 디즈니+ 지브리 오케스트라 콘서트: 뮤지컬에디션 [고양]', start: '2027-01-17', end: '2027-01-17', venue: '고양아람누리', poster: 'PF_PF307524_261126_130706.gif' },
      { id: 'PF307006', rank: 3, title: '지브리 & 디즈니 영화음악 FESTA [수원]', start: '2027-01-10', end: '2027-01-10', venue: '경기아트센터(구. 경기도문화의전당)', poster: 'PF_PF307006_261120_133343.gif' },
      { id: 'PF303629', rank: 4, title: '류이치 사카모토 트리뷰트 콘서트 [성남]', start: '2026-12-23', end: '2026-12-23', venue: '성남아트센터', poster: 'PF_PF303629_261016_145047.gif' },
      { id: 'PF305164', rank: 5, title: '제3회 하모니유스코랄 정기연주회', start: '2026-12-18', end: '2026-12-18', venue: '부천아트센터', poster: 'PF_PF305164_261102_170150.jpg' },
      { id: 'PF308587', rank: 6, title: '제343회 부천필하모닉오케스트라 정기연주회: 이승원의 라흐마니노프', start: '2027-02-26', end: '2027-02-26', venue: '부천아트센터', poster: 'PF_PF308587_261209_140107.jpg' },
      { id: 'PF303460', rank: 7, title: '크리스마스 콘서트: 유키 구라모토와 친구들 [용인]', start: '2026-12-26', end: '2026-12-26', venue: '용인포은아트홀', poster: 'PF_PF303460_261015_140421.gif' },
      { id: 'PF303645', rank: 8, title: '팝페라테너 임형주 초청 독창회: Christmas in Love', start: '2026-12-24', end: '2026-12-24', venue: '고양아람누리', poster: 'PF_PF303645_261016_152905.png' },
      { id: 'PF308583', rank: 9, title: '제344회 부천필하모닉오케스트라 정기연주회: 리오 쿠오크만의 베를리오즈', start: '2027-03-05', end: '2027-03-05', venue: '부천아트센터', poster: 'PF_PF308583_261209_135442.gif' },
      { id: 'PF299537', rank: 10, title: '파리나무십자가소년합창단 특별초청 공연 [성남]', start: '2026-12-22', end: '2026-12-22', venue: '성남아트센터', poster: 'PF_PF299537_260827_142753.gif' },
    ],
    무용: [
      { id: 'PF303363', rank: 1, title: 'BAC 특별기획, 호두까기인형', start: '2026-12-27', end: '2026-12-27', venue: '부천아트센터', poster: 'PF_PF303363_261014_165855.gif' },
      { id: 'PF301127', rank: 2, title: '윤별 발레 컴퍼니, 그랜드 갈라 [용인]', start: '2026-12-12', end: '2026-12-12', venue: '용인포은아트홀', poster: 'PF_PF301127_260916_163503.gif' },
      { id: 'PF307946', rank: 3, title: 'GRAVITY [고양]', start: '2026-12-18', end: '2026-12-20', venue: '고양아람누리', poster: 'PF_PF307946_261202_101202.gif' },
      { id: 'PF307215', rank: 4, title: '몸의 리허설, 리서치 프로젝트: 生生不息 Ⅱ 겹 [고양]', start: '2026-12-10', end: '2026-12-10', venue: '고양아람누리', poster: 'PF_PF307215_261123_143342.png' },
      { id: 'PF307701', rank: 5, title: '정형일 Ballet Creative, 호두까기 인형 [경기 광주]', start: '2026-12-17', end: '2026-12-17', venue: '광주시문화예술의전당 (구. 남한산성아트홀)', poster: 'PF_PF307701_261127_151948.gif' },
    ],
    연극: [
      { id: 'PF307282', rank: 1, title: '사랑해 엄마 [부천]', start: '2027-01-30', end: '2027-01-31', venue: '부천시민회관', poster: 'PF_PF307282_261123_171603.gif' },
      { id: 'PF307959', rank: 2, title: '사랑해 엄마 [평택]', start: '2027-01-16', end: '2027-01-17', venue: '평택아트센터', poster: 'PF_PF307959_261202_104512.gif' },
      { id: 'PF302165', rank: 3, title: '친정엄마와 2박3일 [고양]', start: '2026-12-19', end: '2026-12-20', venue: '고양어울림누리', poster: 'PF_PF302165_260930_152920.jpg' },
      { id: 'PF307636', rank: 4, title: '친정엄마와 2박3일 [부천]', start: '2027-02-19', end: '2027-02-20', venue: '부천시민회관', poster: 'PF_PF307636_261127_105551.gif' },
      { id: 'PF305510', rank: 5, title: '미안해 아빠 [수원]', start: '2027-01-01', end: '2027-03-01', venue: 'KBS 수원아트홀', poster: 'PF_PF305510_261105_103849.png' },
      { id: 'PF301550', rank: 6, title: '보잉보잉 [수원]', start: '2026-11-07', end: '2026-12-27', venue: 'KBS 수원아트홀', poster: 'PF_PF301550_261120_144014.gif' },
      { id: 'PF304175', rank: 7, title: '꽃의 비밀 [용인]', start: '2026-12-19', end: '2026-12-20', venue: '용인시평생학습관 (여성회관)', poster: 'PF_PF304175_261022_134249.gif' },
      { id: 'PF307704', rank: 8, title: '쿼드, 연극의 질문들: 이성열, 화염 [안산]', start: '2027-01-23', end: '2027-01-24', venue: '안산문화예술의전당', poster: 'PF_PF307704_261127_153530.jpg' },
      { id: 'PF305537', rank: 9, title: '해수면 8천미터 지평선에서 [안산]', start: '2026-12-18', end: '2026-12-20', venue: '안산문화예술의전당', poster: 'PF_PF305537_261105_123713.jpg' },
      { id: 'PF308341', rank: 10, title: '옷 찾으러 오셨어요? [경기 광주]', start: '2026-12-29', end: '2026-12-30', venue: '청석에듀씨어터', poster: 'PF_PF308341_261207_140238.jpg' },
    ],
  },
  인천: {
    뮤지컬: [
      { id: 'PF301439', rank: 1, title: '광화문 연가 [인천]', start: '2026-12-19', end: '2026-12-20', venue: '인천문화예술회관', poster: 'PF_PF301439_260921_143643.gif' },
      { id: 'PF307298', rank: 2, title: '로제타 홀: 빛의 일기 [인천]', start: '2026-12-10', end: '2026-12-11', venue: '제물포구 문화회관(구.인천중구문화회관)', poster: 'PF_PF307298_261124_102553.jpg' },
      { id: 'PF304911', rank: 3, title: '당신만이 [부평]', start: '2026-12-12', end: '2026-12-23', venue: '부평아트센터', poster: 'PF_PF304911_261030_121144.jpg' },
      { id: 'PF304258', rank: 4, title: '청소년을 위한 공연축제 Ⅱ, 페이크북 [인천]', start: '2026-12-12', end: '2026-12-12', venue: '인천문화예술회관', poster: 'PF_PF304258_261023_110205.jpg' },
      { id: 'PF306974', rank: 5, title: '산타와 루돌프 [인천 서해]', start: '2026-12-05', end: '2026-12-08', venue: '아띠홀', poster: 'PF_PF306974_261119_135102.png' },
      { id: 'PF303902', rank: 6, title: '사랑을 노래한 시 [인천]', start: '2026-12-04', end: '2026-12-20', venue: '신포아트홀', poster: 'PF_PF303902_261020_141505.jpg' },
    ],
    콘서트: [
      { id: 'PF308031', rank: 1, title: 'ATEEZ WORLD TOUR: ZERO TO ALL [인천]', start: '2027-01-22', end: '2027-01-24', venue: '네이버 아레나 앳 인스파이어(구. 인스파이어 엔터테인먼트 리조트)', poster: 'PF_PF308031_261202_143248.gif' },
      { id: 'PF304185', rank: 2, title: '요네즈 켄시 내한공연', start: '2027-01-14', end: '2027-01-17', venue: '네이버 아레나 앳 인스파이어(구. 인스파이어 엔터테인먼트 리조트)', poster: 'PF_PF304185_261022_135940.gif' },
      { id: 'PF301684', rank: 3, title: '조용필 & 위대한탄생 콘서트 [인천]', start: '2027-01-09', end: '2027-01-09', venue: '송도컨벤시아', poster: 'PF_PF301684_260923_133218.jpg' },
      { id: 'PF307931', rank: 4, title: 'SUPER JUNIOR-D&E LIVE TOUR D&ESTIVAL: The 15/15 [인천]', start: '2027-01-09', end: '2027-01-10', venue: '네이버 아레나 앳 인스파이어(구. 인스파이어 엔터테인먼트 리조트)', poster: 'PF_PF307931_261201_140209.jpg' },
      { id: 'PF301500', rank: 5, title: 'GUMMY Tour Concert : LOVE [인천]', start: '2026-12-31', end: '2026-12-31', venue: '송도컨벤시아', poster: 'PF_PF301500_260921_171333.gif' },
      { id: 'PF306578', rank: 6, title: '한로로 5th 단독콘서트: 물음표', start: '2027-01-02', end: '2027-01-03', venue: '네이버 아레나 앳 인스파이어(구. 인스파이어 엔터테인먼트 리조트)', poster: 'PF_PF306578_261116_161238.gif' },
      { id: 'PF303398', rank: 7, title: '영탁 단독 콘서트: TAK SHOW5 [인천]', start: '2026-12-19', end: '2026-12-20', venue: '인천남동체육관', poster: 'PF_PF303398_261015_103548.jpg' },
      { id: 'PF307355', rank: 8, title: 'FLY TO THE SKY TOUR: Ⅱ [인천]', start: '2027-01-23', end: '2027-01-24', venue: '인천문화예술회관', poster: 'PF_PF307355_261124_141031.jpg' },
      { id: 'PF307362', rank: 9, title: '이은미 콘서트 with 오케스트라: 추억이 핀다 [인천]', start: '2027-01-31', end: '2027-01-31', venue: '인천문화예술회관', poster: 'PF_PF307362_261124_144500.jpg' },
      { id: 'PF297519', rank: 10, title: 'YUURI LIVE [서울]', start: '2026-12-05', end: '2026-12-06', venue: '네이버 아레나 앳 인스파이어(구. 인스파이어 엔터테인먼트 리조트)', poster: 'PF_PF297519_260803_134855.gif' },
    ],
    클래식: [
      { id: 'PF303800', rank: 1, title: '나 홀로 집에 인 콘서트 [인천]', start: '2026-12-12', end: '2026-12-12', venue: '아트센터 인천', poster: 'PF_PF303800_261019_153827.gif' },
      { id: 'PF305157', rank: 2, title: '고전과 낭만사이, 베토벤 & 차이코프스키 & 라흐마니노프 [인천]', start: '2026-12-31', end: '2026-12-31', venue: '아트센터 인천', poster: 'PF_PF305157_261102_164645.gif' },
      { id: 'PF303372', rank: 3, title: '나의 아저씨가 들려주는 크리스마스의 선율 [인천]', start: '2026-12-24', end: '2026-12-25', venue: '인천문화예술회관', poster: 'PF_PF303372_261014_173035.gif' },
      { id: 'PF303207', rank: 4, title: '지브리가 건네는 크리스마스의 선물 [인천]', start: '2026-12-20', end: '2026-12-20', venue: '아트센터 인천', poster: 'PF_PF303207_261013_143857.gif' },
      { id: 'PF304916', rank: 5, title: '월드 애니메이션 OST 콘서트 [인천]', start: '2027-01-31', end: '2027-01-31', venue: '아트센터 인천', poster: 'PF_PF304916_261030_123721.gif' },
      { id: 'PF308772', rank: 6, title: '제11회 더 스트링 오케스트라 자선 콘서트: 6.25참전용사를 위한 신년 자선음악회', start: '2027-01-10', end: '2027-01-10', venue: '아트센터 인천', poster: 'PF_PF308772_261211_145411.jpg' },
      { id: 'PF297763', rank: 7, title: '크리스마스 영화음악 & 캐롤 콘서트 [인천]', start: '2026-12-25', end: '2026-12-25', venue: '아트센터 인천', poster: 'PF_PF297763_260805_135750.gif' },
      { id: 'PF304278', rank: 8, title: '크리스마스 콘서트 [인천]', start: '2026-12-25', end: '2026-12-25', venue: '아트센터 인천', poster: 'PF_PF304278_261023_122405.gif' },
      { id: 'PF304609', rank: 9, title: '지브리 & 디즈니 콘서트 [인천]', start: '2027-01-30', end: '2027-01-30', venue: '아트센터 인천', poster: 'PF_PF304609_261027_143649.gif' },
      { id: 'PF306231', rank: 10, title: 'Christmas Concert: 퍼니밴드 크리스마스 콘서트 [인천]', start: '2026-12-25', end: '2026-12-25', venue: '엘림아트센터', poster: 'PF_PF306231_261112_130734.gif' },
    ],
    무용: [
      { id: 'PF305177', rank: 1, title: '정형일 BALLET CREATIVE, 호두까기 인형 [인천]', start: '2026-12-12', end: '2026-12-12', venue: '인천서해구문화회관(구. 인천서구문화회관)', poster: 'PF_PF305177_261102_173735.jpg' },
      { id: 'PF300638', rank: 2, title: '트라이보울 시리즈, 백연 발레프로젝트와이: MELTING 멜팅 [인천]', start: '2026-12-12', end: '2026-12-12', venue: '트라이보울', poster: 'PF_PF300638_260910_150305.gif' },
      { id: 'PF305825', rank: 3, title: '해설이 있는 발레, 호두까기 인형 [인천]', start: '2026-12-22', end: '2026-12-22', venue: '인천수봉문화회관', poster: 'PF_PF305825_261109_151556.jpg' },
      { id: 'PF307940', rank: 4, title: '인천시립무용단 연말 기획: Dancer\'s Playlist [인천]', start: '2026-12-18', end: '2026-12-19', venue: '인천문화예술회관', poster: 'PF_PF307940_261201_143314.jpg' },
    ],
    연극: [
      { id: 'PF306778', rank: 1, title: '나잇나잇 (NIGHT NIGHT) [인천]', start: '2026-12-26', end: '2026-12-26', venue: '문학시어터', poster: 'PF_PF306778_261118_110425.jpg' },
      { id: 'PF304588', rank: 2, title: '서푼짜리 오페라 [인천]', start: '2026-11-29', end: '2026-12-06', venue: '인천문화예술회관', poster: 'PF_PF304588_261027_134903.gif' },
      { id: 'PF307797', rank: 3, title: '264 [인천]', start: '2026-12-19', end: '2026-12-20', venue: '인천아트플랫폼', poster: 'PF_PF307797_261130_144420.jpg' },
      { id: 'PF307243', rank: 4, title: '크리스마스 특별공연, 이프온리 [인천]', start: '2026-12-25', end: '2026-12-25', venue: '청라복합문화센터 블루노바홀', poster: 'PF_PF307243_261123_153418.gif' },
      { id: 'PF306447', rank: 5, title: '몇 개의 음을 내뱉고 수상한 말을 읊조린다 [인천]', start: '2026-12-11', end: '2026-12-12', venue: '부평아트센터', poster: 'PF_PF306447_261116_104007.gif' },
      { id: 'PF306842', rank: 6, title: '인생 2장 (Chapter Two) [인천]', start: '2026-12-24', end: '2026-12-27', venue: '떼아뜨르 다락 소극장', poster: 'PF_PF306842_261209_131556.gif' },
      { id: 'PF307907', rank: 7, title: '극단 베미드바르, 안톤 체호프 단편선: 상자 속 사나이, 귀여운 여인 [인천]', start: '2027-01-30', end: '2027-01-30', venue: 'findemich (핀더미히)', poster: 'PF_PF307907_261201_123318.png' },
    ],
  },
}

/** 집계 기간(예매일 기준)과 KOPIS 최종 게시 시각 — 화면에 그대로 보여 준다. */
export const SHOW_RANKING_PERIOD = '12/6~12/12'
export const SHOW_RANKING_PUBLISHED_AT = '2026.12.15 17:28'
export const SHOW_RANKING_SOURCE_URL = 'https://kopis.or.kr/por/boxoffice/boxoffice.do?menuId=MNU_000024'

const KOPIS = 'https://kopis.or.kr'
/** 줄인 그림(가로 256px, 12~20KB) — KOPIS 가 자기 화면에 쓰는 것과 같은 길이다. 원본은 0.06~2MB 라 그대로 쓰지 않는다. */
export const showPosterUrl = (s: Show) =>
  `${KOPIS}/_next/image?url=${encodeURIComponent(`/upload/pfmPoster/${s.poster}`)}&w=256&q=75`
/** 줄인 그림을 못 받으면 원본으로 한 번 더 */
export const showPosterFallbackUrl = (s: Show) => `${KOPIS}/upload/pfmPoster/${s.poster}`
export const showInfoUrl = (s: Show) => `${KOPIS}/por/db/pblprfr/pblprfrView.do?menuId=MNU_00020&mt20Id=${s.id}`
