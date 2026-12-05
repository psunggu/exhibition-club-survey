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
      { id: 'PF303043', rank: 1, title: '스위니토드 (SWEENEY TODD)', start: '2026-12-04', end: '2027-05-02', venue: '디큐브링크아트센터', poster: 'PF_PF303043_261012_171201.gif' },
      { id: 'PF302516', rank: 2, title: '레베카 [서울]', start: '2026-11-24', end: '2027-03-14', venue: '충무아트센터', poster: 'PF_PF302516_261006_134804.jpg' },
      { id: 'PF302677', rank: 3, title: '미세스 다웃파이어 [서울]', start: '2026-12-03', end: '2027-02-21', venue: 'GS아트센터', poster: 'PF_PF302677_261007_113759.jpg' },
      { id: 'PF292160', rank: 4, title: '겨울왕국 [서울]', start: '2026-08-13', end: '2027-03-01', venue: '샤롯데씨어터', poster: 'PF_PF292160_260601_111455.gif' },
      { id: 'PF302015', rank: 5, title: '시카고 [서울]', start: '2026-12-05', end: '2027-03-14', venue: 'LG아트센터 서울', poster: 'PF_PF302015_260929_151431.gif' },
      { id: 'PF302842', rank: 6, title: '오페라의 유령 40주년 스페셜 시즌', start: '2026-12-22', end: '2027-02-28', venue: '블루스퀘어', poster: 'PF_PF302842_261008_143949.jpg' },
      { id: 'PF301746', rank: 7, title: '마하고니 [대학로]', start: '2026-11-03', end: '2027-01-24', venue: '링크아트센터', poster: 'PF_PF301746_260928_114407.jpg' },
      { id: 'PF306119', rank: 8, title: '해밀턴 내한공연 (Musical HAMILTON) [서울]', start: '2027-01-21', end: '2027-03-20', venue: '세종문화회관', poster: 'PF_PF306119_261111_144716.png' },
      { id: 'PF301565', rank: 9, title: 'FATED [대학로]', start: '2026-11-03', end: '2027-01-24', venue: '링크아트센터드림', poster: 'PF_PF301565_260922_133248.jpg' },
      { id: 'PF300974', rank: 10, title: '두 도시 이야기', start: '2026-11-11', end: '2027-02-08', venue: '광림아트센터', poster: 'PF_PF300974_260915_132402.gif' },
    ],
    콘서트: [
      { id: 'PF308013', rank: 1, title: 'PLAVE World Tour: KEEP IT MANIC [서울 (앵콜) ]', start: '2027-01-22', end: '2027-01-24', venue: '고척스카이돔', poster: 'PF_PF308013_261202_134841.gif' },
      { id: 'PF308030', rank: 2, title: 'TAEYEON CONCERT: F.L.Y. [서울]', start: '2027-01-15', end: '2027-01-17', venue: '올림픽공원', poster: 'PF_PF308030_261202_143114.jpg' },
      { id: 'PF305189', rank: 3, title: 'NCT WISH 2nd CONCERT TOUR INTO THE WISH: Face Our WISH [서울]', start: '2027-01-15', end: '2027-01-16', venue: '고척스카이돔', poster: 'PF_PF305189_261103_100858.jpg' },
      { id: 'PF308017', rank: 4, title: '이준호 팬콘서트: Twilight', start: '2027-01-15', end: '2027-01-17', venue: '올림픽공원', poster: 'PF_PF308017_261202_140347.png' },
      { id: 'PF307629', rank: 5, title: '마마무 WORLD TOUR: 4WARD FINALE in SEOUL', start: '2027-01-02', end: '2027-01-03', venue: '올림픽공원', poster: 'PF_PF307629_261127_103127.jpg' },
      { id: 'PF307656', rank: 6, title: 'EXO-KASE Fancon Tour: SILENT CITY [서울]', start: '2027-01-08', end: '2027-01-10', venue: '고려대학교 화정체육관', poster: 'PF_PF307656_261127_125053.jpg' },
      { id: 'PF307883', rank: 7, title: '최유리 콘서트: 머무름 [서울 (앵콜) ]', start: '2026-12-12', end: '2026-12-13', venue: '올림픽공원', poster: 'PF_PF307883_261201_104644.png' },
      { id: 'PF306428', rank: 8, title: 'HYUKOH 33 TOUR [서울]', start: '2027-01-15', end: '2027-01-17', venue: '올림픽공원', poster: 'PF_PF306428_261126_130016.png' },
      { id: 'PF308256', rank: 9, title: '이무진 전국투어 콘서트, 겨울 인사: From Winter [서울]', start: '2027-01-16', end: '2027-01-17', venue: '연세대학교 대강당', poster: 'PF_PF308256_261204_155404.gif' },
      { id: 'PF308050', rank: 10, title: '나의 히어로 아카데미아 in 콘서트', start: '2027-02-13', end: '2027-02-13', venue: '경희대학교 평화의전당', poster: 'PF_PF308050_261202_153615.jpg' },
    ],
    클래식: [
      { id: 'PF308054', rank: 1, title: '명일방주 TV 애니메이션 시리즈 오케스트라 콘서트: FILM ON ORCHESTRA [서울]', start: '2027-02-13', end: '2027-02-13', venue: '광운대학교 동해문화예술관', poster: 'PF_PF308054_261202_155817.jpg' },
      { id: 'PF305658', rank: 2, title: '제42회 쏠리스트앙상블 송년음악회', start: '2026-12-03', end: '2026-12-03', venue: '세종문화회관', poster: 'PF_PF305658_261106_115306.png' },
      { id: 'PF307020', rank: 3, title: '낭만주의 거장, 차이코프스키 & 라흐마니노프 [서울]', start: '2027-01-10', end: '2027-01-10', venue: '예술의전당 [서울]', poster: 'PF_PF307020_261119_162529.gif' },
      { id: 'PF285072', rank: 4, title: '국립오페라단 정기공연, 돈 카를로스', start: '2026-12-03', end: '2026-12-06', venue: '예술의전당 [서울]', poster: 'PF_PF285072_260212_132347.gif' },
      { id: 'PF303355', rank: 5, title: '크리스마스 콘서트: 유키 구라모토와 친구들', start: '2026-12-25', end: '2026-12-25', venue: '롯데콘서트홀', poster: 'PF_PF303355_261014_163311.jpg' },
      { id: 'PF307306', rank: 6, title: '진격의 거인 오피셜 오케스트라 콘서트: Symphony from Paradis', start: '2027-03-12', end: '2027-03-14', venue: '롯데콘서트홀', poster: 'PF_PF307306_261124_105433.gif' },
      { id: 'PF307427', rank: 7, title: '조수미 & 빈 요한 슈트라우스 오케스트라 신년음악회 (01.18)', start: '2027-01-18', end: '2027-01-18', venue: '롯데콘서트홀', poster: 'PF_PF307427_261125_132327.jpg' },
      { id: 'PF302791', rank: 8, title: '지브리 & 디즈니 영화음악 FESTA [서울]', start: '2026-12-06', end: '2026-12-06', venue: '세종문화회관', poster: 'PF_PF302791_261008_112038.png' },
      { id: 'PF306413', rank: 9, title: '제4회 앙상블 화담 정기 연주회', start: '2026-12-04', end: '2026-12-04', venue: '세종문화회관', poster: 'PF_PF306413_261113_160601.png' },
      { id: 'PF307469', rank: 10, title: '몬트리올 심포니 오케스트라 & 브루스 리우', start: '2027-02-28', end: '2027-02-28', venue: '예술의전당 [서울]', poster: 'PF_PF307469_261125_151506.gif' },
    ],
    무용: [
      { id: 'PF303402', rank: 1, title: '유니버설발레단, 호두까기인형 [서울 종로]', start: '2026-12-17', end: '2026-12-30', venue: '세종문화회관', poster: 'PF_PF303402_261016_101506.gif' },
      { id: 'PF307339', rank: 2, title: '서울시티발레단, 호두까기 인형 [서울 노원]', start: '2026-12-24', end: '2026-12-26', venue: '노원문화예술회관', poster: 'PF_PF307339_261124_132000.gif' },
      { id: 'PF295928', rank: 3, title: '국립무용단, 향연', start: '2026-12-19', end: '2026-12-26', venue: '국립극장', poster: 'PF_PF295928_261117_155745.gif' },
      { id: 'PF303096', rank: 4, title: '호두까기 인형 [서울 광진]', start: '2026-12-11', end: '2026-12-13', venue: '나루아트센터', poster: 'PF_PF303096_261012_185739.gif' },
      { id: 'PF305440', rank: 5, title: '제6회 SAL 기획공연: DELTA', start: '2026-12-05', end: '2026-12-06', venue: '국립극장', poster: 'PF_PF305440_261104_132956.jpg' },
    ],
    연극: [
      { id: 'PF295977', rank: 1, title: '국립극장, 마당놀이: 춘풍처도 온다', start: '2026-11-27', end: '2027-01-24', venue: '국립극장', poster: 'PF_PF295977_261104_130521.gif' },
      { id: 'PF302924', rank: 2, title: '포쉬 [대학로]', start: '2026-11-03', end: '2027-01-24', venue: '굿씨어터', poster: 'PF_PF302924_261012_131605.jpg' },
      { id: 'PF307088', rank: 3, title: '꽃의 비밀 [서울 (앵콜) ]', start: '2026-12-11', end: '2027-02-14', venue: '예스24 스테이지(구. DCF대명문화공장)', poster: 'PF_PF307088_261120_135332.jpg' },
      { id: 'PF303133', rank: 4, title: '인트라 무로스 (INTRA MUROS)', start: '2026-11-10', end: '2027-02-14', venue: '충무아트센터', poster: 'PF_PF303133_261013_105306.gif' },
      { id: 'PF305968', rank: 5, title: '슛 더 크로우 (Shoot the Crow)', start: '2026-12-08', end: '2027-03-07', venue: '링크아트센터', poster: 'PF_PF305968_261110_134826.jpg' },
      { id: 'PF303036', rank: 6, title: '러브레터 [서울 강남]', start: '2026-11-05', end: '2026-12-27', venue: 'KT&G 상상마당 대치아트홀', poster: 'PF_PF303036_261012_165250.gif' },
      { id: 'PF304403', rank: 7, title: '미안해 아빠 [대학로]', start: '2026-12-09', end: '2027-03-01', venue: '아트하우스', poster: 'PF_PF304403_261202_110733.gif' },
      { id: 'PF293705', rank: 8, title: '2호선 세입자 [JS아트홀]', start: '2026-06-10', end: '2026-12-31', venue: 'JS아트홀 (구. 고스트씨어터 구.다소니씨어터)', poster: 'PF_PF293705_260615_130802.gif' },
      { id: 'PF303908', rank: 9, title: '오픈 더 도어 [대학로]', start: '2026-12-05', end: '2027-03-07', venue: '예스24아트원(구.대학로아트원씨어터)', poster: 'PF_PF303908_261020_142951.jpg' },
      { id: 'PF304705', rank: 10, title: '국립극단, 안트로폴리스 Ⅴ: 안티고네/에필로그', start: '2026-12-02', end: '2026-12-26', venue: '국립극단 [명동]', poster: 'PF_PF304705_261030_131840.gif' },
    ],
  },
  경기: {
    뮤지컬: [
      { id: 'PF308269', rank: 1, title: '캣츠 내한공연 (Musical CATS) [성남]', start: '2027-01-29', end: '2027-01-31', venue: '성남아트센터', poster: 'PF_PF308269_261204_170137.gif' },
      { id: 'PF301001', rank: 2, title: '광화문 연가 [수원]', start: '2027-01-02', end: '2027-01-03', venue: '경기아트센터(구. 경기도문화의전당)', poster: 'PF_PF301001_260915_143727.gif' },
      { id: 'PF299684', rank: 3, title: '빨래 [수원]', start: '2026-12-25', end: '2026-12-27', venue: '경기아트센터(구. 경기도문화의전당)', poster: 'PF_PF299684_260831_111230.gif' },
      { id: 'PF307175', rank: 4, title: '뮤지컬 갈라: Quattro [수원]', start: '2026-12-02', end: '2026-12-02', venue: '경기아트센터(구. 경기도문화의전당)', poster: 'PF_PF307175_261123_125755.gif' },
      { id: 'PF303612', rank: 5, title: '오지게 재밌는 가시나들 [안산]', start: '2026-12-04', end: '2026-12-05', venue: '안산문화예술의전당', poster: 'PF_PF303612_261016_141757.jpg' },
      { id: 'PF307223', rank: 6, title: '반월시즌 송년음악회: 크리스마스 뮤지컬 갈라 [포천]', start: '2026-12-24', end: '2026-12-24', venue: '포천반월아트홀', poster: 'PF_PF307223_261123_144955.gif' },
      { id: 'PF305737', rank: 7, title: '송년음악회 Ⅱ, 가장 완벽한 엔딩 [하남]', start: '2026-12-26', end: '2026-12-26', venue: '하남문화예술회관', poster: 'PF_PF305737_261109_123809.gif' },
      { id: 'PF306042', rank: 8, title: '애기봉 [김포]', start: '2026-12-11', end: '2026-12-12', venue: '김포아트홀', poster: 'PF_PF306042_261111_110434.gif' },
      { id: 'PF303193', rank: 9, title: '오지게 재밌는 가시나들 [과천]', start: '2026-12-11', end: '2026-12-12', venue: '과천시민회관', poster: 'PF_PF303193_261013_141054.gif' },
      { id: 'PF305395', rank: 10, title: '바둑이와 세리 [용인]', start: '2026-12-19', end: '2026-12-19', venue: '용인문화예술원', poster: 'PF_PF305395_261104_105402.gif' },
    ],
    콘서트: [
      { id: 'PF307920', rank: 1, title: 'YOASOBI 11-CITY ASIA-OCEANIA TOUR: 초행성 [고양]', start: '2027-04-17', end: '2027-04-17', venue: '고양종합운동장', poster: 'PF_PF307920_261201_133143.jpg' },
      { id: 'PF308073', rank: 2, title: '김용빈 전국투어 콘서트: 동행 [성남]', start: '2027-01-09', end: '2027-01-10', venue: '성남아트센터', poster: 'PF_PF308073_261203_103432.gif' },
      { id: 'PF308034', rank: 3, title: 'COUNTDOWN FANTASY', start: '2026-12-31', end: '2026-12-31', venue: '킨텍스', poster: 'PF_PF308034_261202_143630.gif' },
      { id: 'PF306699', rank: 4, title: 'FORESTELLA CONCERT, BEYOND: EDGE OF LIGHT [일산]', start: '2026-12-24', end: '2026-12-25', venue: '킨텍스', poster: 'PF_PF306699_261117_134224.jpg' },
      { id: 'PF307708', rank: 5, title: '조항조 전국투어 콘서트: 생각 [평택]', start: '2027-01-10', end: '2027-01-10', venue: '평택아트센터', poster: 'PF_PF307708_261127_155405.gif' },
      { id: 'PF303493', rank: 6, title: '이찬원 콘서트: 찬스 감사제: 함께여서 찬란했습니다', start: '2026-12-18', end: '2026-12-20', venue: '킨텍스', poster: 'PF_PF303493_261015_151253.jpg' },
      { id: 'PF301394', rank: 7, title: 'GUMMY Tour Concert: LOVE [용인]', start: '2027-01-09', end: '2027-01-10', venue: '용인포은아트홀', poster: 'PF_PF301394_260921_130122.gif' },
      { id: 'PF301332', rank: 8, title: '김건모. 35TH ANNIVERSARY LIVE TOUR [고양]', start: '2026-12-26', end: '2026-12-26', venue: '킨텍스', poster: 'PF_PF301332_260918_143733.jpg' },
      { id: 'PF305863', rank: 9, title: '박창근 장르 연말 콘서트: Good to See You [구리]', start: '2026-12-30', end: '2026-12-31', venue: '구리아트홀', poster: 'PF_PF305863_261109_162656.gif' },
      { id: 'PF306284', rank: 10, title: 'WAVE of ECLIPSE [고양]', start: '2026-12-19', end: '2026-12-19', venue: '킨텍스', poster: 'PF_PF306284_261112_150728.jpg' },
    ],
    클래식: [
      { id: 'PF307999', rank: 1, title: '고양문화재단 디지털 해외공연영상 시리즈, 빈 필하모닉 신년음악회 라이브 [고양] (영상화)', start: '2027-01-01', end: '2027-01-01', venue: '고양아람누리', poster: 'PF_PF307999_261202_131851.jpg' },
      { id: 'PF304575', rank: 2, title: '크리스마스 지브리 & 디즈니 OST 콘서트 [성남]', start: '2026-12-24', end: '2026-12-25', venue: '성남아트센터', poster: 'PF_PF304575_261027_131319.gif' },
      { id: 'PF308225', rank: 3, title: '안성맞춤아트홀 신년음악회: 이 무지치 내한공연', start: '2027-01-15', end: '2027-01-15', venue: '안성맞춤아트홀', poster: 'PF_PF308225_261204_142003.gif' },
      { id: 'PF304242', rank: 4, title: '조수미 세계무대 데뷔 40주년 기념공연: Continuum [고양]', start: '2026-12-30', end: '2026-12-30', venue: '고양아람누리', poster: 'PF_PF304242_261023_101508.gif' },
      { id: 'PF307011', rank: 5, title: '라 보엠 [군포]', start: '2026-12-18', end: '2026-12-19', venue: '군포문화예술회관', poster: 'PF_PF307011_261119_153718.gif' },
      { id: 'PF303460', rank: 6, title: '크리스마스 콘서트: 유키 구라모토와 친구들 [용인]', start: '2026-12-26', end: '2026-12-26', venue: '용인포은아트홀', poster: 'PF_PF303460_261015_140421.gif' },
      { id: 'PF303629', rank: 7, title: '류이치 사카모토 트리뷰트 콘서트 [성남]', start: '2026-12-23', end: '2026-12-23', venue: '성남아트센터', poster: 'PF_PF303629_261016_145047.gif' },
      { id: 'PF308176', rank: 8, title: '제38회 문화예술법인 메리 정기연주회, 영웅: 베토벤 3번 & 영화음악 콘서트', start: '2027-01-23', end: '2027-01-23', venue: '성남아트센터', poster: 'PF_PF308176_261204_110518.gif' },
      { id: 'PF305984', rank: 9, title: '고양월드클래식, 고양-몽펠리에 페스티벌 오케스트라 with 백건우 [고양]', start: '2026-12-19', end: '2026-12-19', venue: '고양아람누리', poster: 'PF_PF305984_261110_142210.jpeg' },
      { id: 'PF307449', rank: 10, title: '크리스마스 콘서트: 유키 구라모토와 친구들 [평택]', start: '2026-12-27', end: '2026-12-27', venue: '평택아트센터', poster: 'PF_PF307449_261125_140910.jpg' },
    ],
    무용: [
      { id: 'PF301127', rank: 1, title: '윤별 발레 컴퍼니, 그랜드 갈라 [용인]', start: '2026-12-12', end: '2026-12-12', venue: '용인포은아트홀', poster: 'PF_PF301127_260916_163503.gif' },
      { id: 'PF307701', rank: 2, title: '정형일 Ballet Creative, 호두까기 인형 [경기 광주]', start: '2026-12-17', end: '2026-12-17', venue: '광주시문화예술의전당 (구. 남한산성아트홀)', poster: 'PF_PF307701_261127_151948.gif' },
      { id: 'PF303363', rank: 3, title: 'BAC 특별기획, 호두까기인형', start: '2026-12-27', end: '2026-12-27', venue: '부천아트센터', poster: 'PF_PF303363_261014_165855.gif' },
      { id: 'PF305269', rank: 4, title: '해설이 있는 차이코프스키 3대 명작 발레: Dream of Winter [수원]', start: '2026-12-05', end: '2026-12-05', venue: '수원문화원 (빛누리아트홀)', poster: 'PF_PF305269_261103_135829.gif' },
      { id: 'PF304808', rank: 5, title: 'The Original 안성맞춤 오리지널, 더 클래식: 애매모호한 백조들 [안성]', start: '2026-12-04', end: '2026-12-05', venue: '안성맞춤아트홀', poster: 'PF_PF304808_261029_123437.gif' },
    ],
    연극: [
      { id: 'PF307959', rank: 1, title: '사랑해 엄마 [평택]', start: '2027-01-16', end: '2027-01-17', venue: '평택아트센터', poster: 'PF_PF307959_261202_104512.gif' },
      { id: 'PF302165', rank: 2, title: '친정엄마와 2박3일 [고양]', start: '2026-12-19', end: '2026-12-20', venue: '고양어울림누리', poster: 'PF_PF302165_260930_152920.jpg' },
      { id: 'PF289131', rank: 3, title: 'ASAC 청소년 연극, 유원 [안산]', start: '2026-11-26', end: '2026-11-27', venue: '안산문화예술의전당', poster: 'PF_PF289131_260410_144112.gif' },
      { id: 'PF302597', rank: 4, title: '친정엄마와 2박3일 [하남]', start: '2026-12-04', end: '2026-12-05', venue: '하남문화예술회관', poster: 'PF_PF302597_261006_161337.png' },
      { id: 'PF307282', rank: 5, title: '사랑해 엄마 [부천]', start: '2027-01-30', end: '2027-01-31', venue: '부천시민회관', poster: 'PF_PF307282_261123_171603.gif' },
      { id: 'PF301550', rank: 6, title: '보잉보잉 [수원]', start: '2026-11-07', end: '2026-12-27', venue: 'KBS 수원아트홀', poster: 'PF_PF301550_261120_144014.gif' },
      { id: 'PF305566', rank: 7, title: '어느계단 이야기 [수원]', start: '2026-12-03', end: '2026-12-06', venue: '경기아트센터(구. 경기도문화의전당)', poster: 'PF_PF305566_261120_161943.gif' },
      { id: 'PF305510', rank: 8, title: '미안해 아빠 [수원]', start: '2027-01-01', end: '2027-03-01', venue: 'KBS 수원아트홀', poster: 'PF_PF305510_261105_103849.png' },
      { id: 'PF307636', rank: 9, title: '친정엄마와 2박3일 [부천]', start: '2027-02-19', end: '2027-02-20', venue: '부천시민회관', poster: 'PF_PF307636_261127_105551.gif' },
      { id: 'PF307704', rank: 10, title: '쿼드, 연극의 질문들: 이성열, 화염 [안산]', start: '2027-01-23', end: '2027-01-24', venue: '안산문화예술의전당', poster: 'PF_PF307704_261127_153530.jpg' },
    ],
  },
  인천: {
    뮤지컬: [
      { id: 'PF301439', rank: 1, title: '광화문 연가 [인천]', start: '2026-12-19', end: '2026-12-20', venue: '인천문화예술회관', poster: 'PF_PF301439_260921_143643.gif' },
      { id: 'PF304911', rank: 2, title: '당신만이 [부평]', start: '2026-12-12', end: '2026-12-23', venue: '부평아트센터', poster: 'PF_PF304911_261030_121144.jpg' },
      { id: 'PF306974', rank: 3, title: '산타와 루돌프 [인천 서해]', start: '2026-12-05', end: '2026-12-08', venue: '아띠홀', poster: 'PF_PF306974_261119_135102.png' },
      { id: 'PF304258', rank: 4, title: '청소년을 위한 공연축제 Ⅱ, 페이크북 [인천]', start: '2026-12-12', end: '2026-12-12', venue: '인천문화예술회관', poster: 'PF_PF304258_261023_110205.jpg' },
      { id: 'PF307298', rank: 5, title: '로제타 홀: 빛의 일기 [인천]', start: '2026-12-10', end: '2026-12-11', venue: '제물포구 문화회관(구.인천중구문화회관)', poster: 'PF_PF307298_261124_102553.jpg' },
      { id: 'PF303902', rank: 6, title: '사랑을 노래한 시 [인천]', start: '2026-12-04', end: '2026-12-20', venue: '신포아트홀', poster: 'PF_PF303902_261020_141505.jpg' },
    ],
    콘서트: [
      { id: 'PF307931', rank: 1, title: 'SUPER JUNIOR-D&E LIVE TOUR D&ESTIVAL: The 15/15 [인천]', start: '2027-01-09', end: '2027-01-10', venue: '네이버 아레나 앳 인스파이어(구. 인스파이어 엔터테인먼트 리조트)', poster: 'PF_PF307931_261201_140209.jpg' },
      { id: 'PF308031', rank: 2, title: 'ATEEZ WORLD TOUR: ZERO TO ALL [인천]', start: '2027-01-22', end: '2027-01-24', venue: '네이버 아레나 앳 인스파이어(구. 인스파이어 엔터테인먼트 리조트)', poster: 'PF_PF308031_261202_143248.gif' },
      { id: 'PF301684', rank: 3, title: '조용필 & 위대한탄생 콘서트 [인천]', start: '2027-01-09', end: '2027-01-09', venue: '송도컨벤시아', poster: 'PF_PF301684_260923_133218.jpg' },
      { id: 'PF300401', rank: 4, title: '무명전설 전국투어 콘서트 [인천]', start: '2026-12-05', end: '2026-12-05', venue: '인천남동체육관', poster: 'PF_PF300401_260908_132947.gif' },
      { id: 'PF303398', rank: 5, title: '영탁 단독 콘서트: TAK SHOW5 [인천]', start: '2026-12-19', end: '2026-12-20', venue: '인천남동체육관', poster: 'PF_PF303398_261015_103548.jpg' },
      { id: 'PF301500', rank: 6, title: 'GUMMY Tour Concert : LOVE [인천]', start: '2026-12-31', end: '2026-12-31', venue: '송도컨벤시아', poster: 'PF_PF301500_260921_171333.gif' },
      { id: 'PF307362', rank: 7, title: '이은미 콘서트 with 오케스트라: 추억이 핀다 [인천]', start: '2027-01-31', end: '2027-01-31', venue: '인천문화예술회관', poster: 'PF_PF307362_261124_144500.jpg' },
      { id: 'PF304197', rank: 8, title: '변진섭 전국투어 콘서트: 변천사 시즌 2.7: 타임머신 [인천]', start: '2026-12-12', end: '2026-12-12', venue: '인천문화예술회관', poster: 'PF_PF304197_261022_142615.jpg' },
      { id: 'PF304908', rank: 9, title: '먼데이키즈 연말 콘서트: 여정, 두번째 다시 우리 [부평]', start: '2026-12-19', end: '2026-12-19', venue: '부평아트센터', poster: 'PF_PF304908_261030_115323.png' },
      { id: 'PF307355', rank: 10, title: 'FLY TO THE SKY TOUR: Ⅱ [인천]', start: '2027-01-23', end: '2027-01-24', venue: '인천문화예술회관', poster: 'PF_PF307355_261124_141031.jpg' },
    ],
    클래식: [
      { id: 'PF303800', rank: 1, title: '나 홀로 집에 인 콘서트 [인천]', start: '2026-12-12', end: '2026-12-12', venue: '아트센터 인천', poster: 'PF_PF303800_261019_153827.gif' },
      { id: 'PF305157', rank: 2, title: '고전과 낭만사이, 베토벤 & 차이코프스키 & 라흐마니노프 [인천]', start: '2026-12-31', end: '2026-12-31', venue: '아트센터 인천', poster: 'PF_PF305157_261102_164645.gif' },
      { id: 'PF302912', rank: 3, title: '크리스마스 지브리 & 디즈니 OST 콘서트 [인천]', start: '2026-12-06', end: '2026-12-06', venue: '아트센터 인천', poster: 'PF_PF302912_261012_125151.gif' },
      { id: 'PF304907', rank: 4, title: 'ACI 송년음악회, 오페라 갈라 콘서트 [인천]', start: '2026-12-05', end: '2026-12-05', venue: '아트센터 인천', poster: 'PF_PF304907_261030_114935.gif' },
      { id: 'PF297763', rank: 5, title: '크리스마스 영화음악 & 캐롤 콘서트 [인천]', start: '2026-12-25', end: '2026-12-25', venue: '아트센터 인천', poster: 'PF_PF297763_260805_135750.gif' },
      { id: 'PF303372', rank: 6, title: '나의 아저씨가 들려주는 크리스마스의 선율 [인천]', start: '2026-12-24', end: '2026-12-25', venue: '인천문화예술회관', poster: 'PF_PF303372_261014_173035.gif' },
      { id: 'PF303207', rank: 7, title: '지브리가 건네는 크리스마스의 선물 [인천]', start: '2026-12-20', end: '2026-12-20', venue: '아트센터 인천', poster: 'PF_PF303207_261013_143857.gif' },
      { id: 'PF304278', rank: 8, title: '크리스마스 콘서트 [인천]', start: '2026-12-25', end: '2026-12-25', venue: '아트센터 인천', poster: 'PF_PF304278_261023_122405.gif' },
      { id: 'PF306261', rank: 9, title: 'AMIGO, 세 명의 악사와 한 편의 밤: 박규희, 강아솔, 김송현 [인천]', start: '2026-12-24', end: '2026-12-24', venue: '아트센터 인천', poster: 'PF_PF306261_261112_141045.gif' },
      { id: 'PF304916', rank: 10, title: '월드 애니메이션 OST 콘서트 [인천]', start: '2027-01-31', end: '2027-01-31', venue: '아트센터 인천', poster: 'PF_PF304916_261030_123721.gif' },
    ],
    무용: [
      { id: 'PF296661', rank: 1, title: '호두까기 인형 [인천]', start: '2026-12-04', end: '2026-12-05', venue: '부평아트센터', poster: 'PF_PF296661_260722_143206.gif' },
      { id: 'PF305177', rank: 2, title: '정형일 BALLET CREATIVE, 호두까기 인형 [인천]', start: '2026-12-12', end: '2026-12-12', venue: '인천서해구문화회관(구. 인천서구문화회관)', poster: 'PF_PF305177_261102_173735.jpg' },
      { id: 'PF307940', rank: 3, title: '인천시립무용단 연말 기획: Dancer\'s Playlist [인천]', start: '2026-12-18', end: '2026-12-19', venue: '인천문화예술회관', poster: 'PF_PF307940_261201_143314.jpg' },
      { id: 'PF300638', rank: 4, title: '트라이보울 시리즈, 백연 발레프로젝트와이: MELTING 멜팅 [인천]', start: '2026-12-12', end: '2026-12-12', venue: '트라이보울', poster: 'PF_PF300638_260910_150305.gif' },
      { id: 'PF305825', rank: 5, title: '해설이 있는 발레, 호두까기 인형 [인천]', start: '2026-12-22', end: '2026-12-22', venue: '인천수봉문화회관', poster: 'PF_PF305825_261109_151556.jpg' },
    ],
    연극: [
      { id: 'PF304588', rank: 1, title: '서푼짜리 오페라 [인천]', start: '2026-11-29', end: '2026-12-06', venue: '인천문화예술회관', poster: 'PF_PF304588_261027_134903.gif' },
      { id: 'PF306778', rank: 2, title: '나잇나잇 (NIGHT NIGHT) [인천]', start: '2026-12-26', end: '2026-12-26', venue: '문학시어터', poster: 'PF_PF306778_261118_110425.jpg' },
      { id: 'PF306447', rank: 3, title: '몇 개의 음을 내뱉고 수상한 말을 읊조린다 [인천]', start: '2026-12-11', end: '2026-12-12', venue: '부평아트센터', poster: 'PF_PF306447_261116_104007.gif' },
      { id: 'PF307797', rank: 4, title: '264 [인천]', start: '2026-12-19', end: '2026-12-20', venue: '인천아트플랫폼', poster: 'PF_PF307797_261130_144420.jpg' },
      { id: 'PF307907', rank: 5, title: '극단 베미드바르, 안톤 체호프 단편선: 상자 속 사나이, 귀여운 여인 [인천]', start: '2027-01-30', end: '2027-01-30', venue: 'findemich (핀더미히)', poster: 'PF_PF307907_261201_123318.png' },
    ],
  },
}

/** 집계 기간(예매일 기준)과 KOPIS 최종 게시 시각 — 화면에 그대로 보여 준다. */
export const SHOW_RANKING_PERIOD = '11/29~12/5'
export const SHOW_RANKING_PUBLISHED_AT = '2026.12.05 17:27'
export const SHOW_RANKING_SOURCE_URL = 'https://kopis.or.kr/por/boxoffice/boxoffice.do?menuId=MNU_000024'

const KOPIS = 'https://kopis.or.kr'
/** 줄인 그림(가로 256px, 12~20KB) — KOPIS 가 자기 화면에 쓰는 것과 같은 길이다. 원본은 0.06~2MB 라 그대로 쓰지 않는다. */
export const showPosterUrl = (s: Show) =>
  `${KOPIS}/_next/image?url=${encodeURIComponent(`/upload/pfmPoster/${s.poster}`)}&w=256&q=75`
/** 줄인 그림을 못 받으면 원본으로 한 번 더 */
export const showPosterFallbackUrl = (s: Show) => `${KOPIS}/upload/pfmPoster/${s.poster}`
export const showInfoUrl = (s: Show) => `${KOPIS}/por/db/pblprfr/pblprfrView.do?menuId=MNU_00020&mt20Id=${s.id}`
