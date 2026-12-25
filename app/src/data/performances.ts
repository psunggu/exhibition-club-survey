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
      { id: 'PF302015', rank: 1, title: '시카고 [서울]', start: '2026-12-05', end: '2027-03-14', venue: 'LG아트센터 서울', poster: 'PF_PF302015_260929_151431.gif' },
      { id: 'PF302516', rank: 2, title: '레베카 [서울]', start: '2026-11-24', end: '2027-03-14', venue: '충무아트센터', poster: 'PF_PF302516_261006_134804.jpg' },
      { id: 'PF302677', rank: 3, title: '미세스 다웃파이어 [서울]', start: '2026-12-03', end: '2027-02-21', venue: 'GS아트센터', poster: 'PF_PF302677_261007_113759.jpg' },
      { id: 'PF292160', rank: 4, title: '겨울왕국 [서울]', start: '2026-08-13', end: '2027-03-01', venue: '샤롯데씨어터', poster: 'PF_PF292160_260601_111455.gif' },
      { id: 'PF303043', rank: 5, title: '스위니토드 (SWEENEY TODD)', start: '2026-12-04', end: '2027-05-02', venue: '디큐브링크아트센터', poster: 'PF_PF303043_261012_171201.gif' },
      { id: 'PF305507', rank: 6, title: '아가사 AGATHA [대학로]', start: '2026-12-09', end: '2027-02-28', venue: 'NOL 서경스퀘어(구. 서경대학교 공연예술센터)', poster: 'PF_PF305507_261105_103416.gif' },
      { id: 'PF302842', rank: 7, title: '오페라의 유령 40주년 스페셜 시즌', start: '2026-12-22', end: '2027-02-28', venue: '블루스퀘어', poster: 'PF_PF302842_261008_143949.jpg' },
      { id: 'PF308733', rank: 8, title: '이상한 변호사 우영우', start: '2027-01-17', end: '2027-02-06', venue: '티켓링크 1975 씨어터(구.능동 어린이회관)', poster: 'PF_PF308733_261211_105556.gif' },
      { id: 'PF300974', rank: 9, title: '두 도시 이야기 [서울]', start: '2026-11-11', end: '2027-02-08', venue: '광림아트센터', poster: 'PF_PF300974_260915_132402.gif' },
      { id: 'PF309292', rank: 10, title: '오셀로와 이아고 [대학로]', start: '2027-01-14', end: '2027-04-04', venue: 'NOL 씨어터 대학로 (구. 대학로뮤지컬센터)', poster: 'PF_PF309292_261221_105154.gif' },
    ],
    콘서트: [
      { id: 'PF309127', rank: 1, title: 'IVE WORLD TOUR: SHOW WHAT I AM (앵콜)', start: '2027-01-29', end: '2027-01-31', venue: '올림픽공원', poster: 'PF_PF309127_261217_124014.jpg' },
      { id: 'PF309271', rank: 2, title: '우마무스메 프리티 더비 7th EVENT WORLD TOUR: THE STAGE [서울]', start: '2027-03-13', end: '2027-03-14', venue: '고려대학교 화정체육관', poster: 'PF_PF309271_261218_150644.png' },
      { id: 'PF308986', rank: 3, title: '이창섭 단독 콘서트: Onknown [서울]', start: '2027-01-30', end: '2027-01-31', venue: '장충체육관', poster: 'PF_PF308986_261215_134936.gif' },
      { id: 'PF307107', rank: 4, title: 'DAY6 Special Concert: The Present', start: '2026-12-18', end: '2026-12-20', venue: '올림픽공원', poster: 'PF_PF307107_261120_144210.gif' },
      { id: 'PF305815', rank: 5, title: '성시경 연말 콘서트: 성시경', start: '2026-12-31', end: '2027-01-03', venue: '올림픽공원', poster: 'PF_PF305815_261109_145843.gif' },
      { id: 'PF308030', rank: 6, title: 'TAEYEON CONCERT: F.L.Y. [서울]', start: '2027-01-15', end: '2027-01-17', venue: '올림픽공원', poster: 'PF_PF308030_261202_143114.jpg' },
      { id: 'PF308488', rank: 7, title: '우리들의 발라드2 전국투어 콘서트 [서울]', start: '2027-01-15', end: '2027-01-17', venue: '장충체육관', poster: 'PF_PF308488_261208_133636.jpg' },
      { id: 'PF309135', rank: 8, title: 'Minami (美波) Timesick Traveler [서울]', start: '2027-03-27', end: '2027-03-28', venue: '예스24 라이브홀 (구. 악스코리아)', poster: 'PF_PF309135_261217_131706.jpg' },
      { id: 'PF309016', rank: 9, title: '오카시 단독 콘서트: THE FIRST', start: '2027-01-30', end: '2027-01-31', venue: '명화라이브홀', poster: 'PF_PF309016_261215_150059.gif' },
      { id: 'PF309276', rank: 10, title: '홍지윤 단독 콘서트: 복 띄워라', start: '2027-01-30', end: '2027-01-31', venue: 'NOL 씨어터 대학로 (구. 대학로뮤지컬센터)', poster: 'PF_PF309276_261218_152850.gif' },
    ],
    클래식: [
      { id: 'PF309065', rank: 1, title: '성 토마스 합창단 & 라이프치히 게반트하우스 오케스트라, 바흐 마태수난곡', start: '2027-03-13', end: '2027-03-13', venue: '예술의전당 [서울]', poster: 'PF_PF309065_261216_133345.gif' },
      { id: 'PF309373', rank: 2, title: '홀로라이브 콘서트: Our New Symphony [서울]', start: '2027-01-23', end: '2027-01-24', venue: 'KBS [본관]', poster: 'PF_PF309373_261221_153751.png' },
      { id: 'PF309235', rank: 3, title: '이반 피셔 & 부다페스트 페스티벌 오케스트라 [서울] (02.27)', start: '2027-02-27', end: '2027-02-27', venue: '예술의전당 [서울]', poster: 'PF_PF309235_261218_124918.gif' },
      { id: 'PF309039', rank: 4, title: '이반 피셔 & 부다페스트 페스티벌 오케스트라 [서울] (02.26)', start: '2027-02-26', end: '2027-02-26', venue: '롯데콘서트홀', poster: 'PF_PF309039_261216_111332.jpg' },
      { id: 'PF309245', rank: 5, title: '이반 피셔 & 부다페스트 페스티벌 오케스트라 [서울] (02.24)', start: '2027-02-24', end: '2027-02-24', venue: '예술의전당 [서울]', poster: 'PF_PF309245_261218_131622.gif' },
      { id: 'PF309169', rank: 6, title: '팬텀 포 테너스: 신년음악회', start: '2027-01-10', end: '2027-01-10', venue: '롯데콘서트홀', poster: 'PF_PF309169_261217_144136.gif' },
      { id: 'PF309003', rank: 7, title: '제269회 국립심포니오케스트라 정기연주회: 로맨틱 스피릿 Ⅰ', start: '2027-02-19', end: '2027-02-19', venue: '예술의전당 [서울]', poster: 'PF_PF309003_261215_142149.gif' },
      { id: 'PF307306', rank: 8, title: '진격의 거인 오피셜 오케스트라 콘서트: Symphony from Paradis', start: '2027-03-12', end: '2027-03-14', venue: '롯데콘서트홀', poster: 'PF_PF307306_261124_105433.gif' },
      { id: 'PF303291', rank: 9, title: '지브리 & 디즈니 영화음악 FESTA [서울] (01.02)', start: '2027-01-02', end: '2027-01-02', venue: '롯데콘서트홀', poster: 'PF_PF303291_261014_131734.jpg' },
      { id: 'PF303355', rank: 10, title: '크리스마스 콘서트: 유키 구라모토와 친구들', start: '2026-12-25', end: '2026-12-25', venue: '롯데콘서트홀', poster: 'PF_PF303355_261014_163311.jpg' },
    ],
    무용: [
      { id: 'PF303402', rank: 1, title: '유니버설발레단, 호두까기인형 [서울 종로]', start: '2026-12-17', end: '2026-12-30', venue: '세종문화회관', poster: 'PF_PF303402_261016_101506.gif' },
      { id: 'PF305394', rank: 2, title: '예술의전당 & 국립발레단, 호두까기인형 [서울]', start: '2026-12-11', end: '2026-12-27', venue: '예술의전당 [서울]', poster: 'PF_PF305394_261214_155631.gif' },
      { id: 'PF306396', rank: 3, title: '호두까기 인형 [서울 서대문]', start: '2026-12-24', end: '2026-12-25', venue: '서대문문화체육회관', poster: 'PF_PF306396_261125_170403.png' },
      { id: 'PF307339', rank: 4, title: '서울시티발레단, 호두까기 인형 [서울 노원]', start: '2026-12-24', end: '2026-12-26', venue: '노원문화예술회관', poster: 'PF_PF307339_261124_132000.gif' },
      { id: 'PF295928', rank: 5, title: '국립무용단, 향연', start: '2026-12-19', end: '2026-12-26', venue: '국립극장', poster: 'PF_PF295928_261117_155745.gif' },
    ],
    연극: [
      { id: 'PF305728', rank: 1, title: '두 번째 아이', start: '2026-12-08', end: '2027-03-28', venue: 'LG아트센터 서울', poster: 'PF_PF305728_261109_114350.gif' },
      { id: 'PF295977', rank: 2, title: '국립극장, 마당놀이: 춘풍처도 온다', start: '2026-11-27', end: '2027-01-24', venue: '국립극장', poster: 'PF_PF295977_261104_130521.gif' },
      { id: 'PF307088', rank: 3, title: '꽃의 비밀 [서울 (앵콜) ]', start: '2026-12-11', end: '2027-02-14', venue: '예스24 스테이지(구. DCF대명문화공장)', poster: 'PF_PF307088_261217_140329.gif' },
      { id: 'PF304638', rank: 4, title: '투셰 [대학로]', start: '2026-11-28', end: '2027-01-24', venue: '대학로 자유극장 (자유문화발전소)', poster: 'PF_PF304638_261028_102406.gif' },
      { id: 'PF306822', rank: 5, title: '돌아온다 [대학로]', start: '2026-12-13', end: '2027-01-24', venue: '링크아트센터드림', poster: 'PF_PF306822_261118_140431.gif' },
      { id: 'PF307703', rank: 6, title: '바닷마을 다이어리 [서울]', start: '2026-12-17', end: '2027-03-14', venue: '예술의전당 [서울]', poster: 'PF_PF307703_261127_153403.gif' },
      { id: 'PF304403', rank: 7, title: '미안해 아빠 [대학로]', start: '2026-12-09', end: '2027-03-01', venue: '아트하우스', poster: 'PF_PF304403_261202_110733.gif' },
      { id: 'PF293705', rank: 8, title: '2호선 세입자 [JS아트홀]', start: '2026-06-10', end: '2027-01-31', venue: 'JS아트홀 (구. 고스트씨어터 구.다소니씨어터)', poster: 'PF_PF293705_260615_130802.gif' },
      { id: 'PF306600', rank: 9, title: '리턴 투 햄릿', start: '2027-01-05', end: '2027-03-07', venue: '국립극장', poster: 'PF_PF306600_261209_162918.gif' },
      { id: 'PF304623', rank: 10, title: '리바이벌 (REVIVER)', start: '2026-10-28', end: '2026-11-10', venue: '로드 유미플레이 2', poster: 'PF_PF304623_261030_095257.png' },
    ],
  },
  경기: {
    뮤지컬: [
      { id: 'PF309040', rank: 1, title: '캣츠 내한공연 (Musical CATS) [평택]', start: '2027-01-22', end: '2027-01-24', venue: '평택아트센터', poster: 'PF_PF309040_261216_111439.jpg' },
      { id: 'PF308269', rank: 2, title: '캣츠 내한공연 (Musical CATS) [성남]', start: '2027-01-29', end: '2027-01-31', venue: '성남아트센터', poster: 'PF_PF308269_261204_170137.gif' },
      { id: 'PF301001', rank: 3, title: '광화문 연가 [수원]', start: '2027-01-02', end: '2027-01-03', venue: '경기아트센터(구. 경기도문화의전당)', poster: 'PF_PF301001_260915_143727.gif' },
      { id: 'PF299684', rank: 4, title: '빨래 [수원]', start: '2026-12-25', end: '2026-12-27', venue: '경기아트센터(구. 경기도문화의전당)', poster: 'PF_PF299684_260831_111230.gif' },
      { id: 'PF308995', rank: 5, title: '뮤지컬 배우 민우혁 & 유리아 & 조형균과 함께하는 송년음악회: 겨울의 여운 [안양]', start: '2026-12-29', end: '2026-12-29', venue: '안양아트센터', poster: 'PF_PF308995_261215_140232.gif' },
      { id: 'PF305737', rank: 6, title: '송년음악회 Ⅱ, 가장 완벽한 엔딩 [하남]', start: '2026-12-26', end: '2026-12-26', venue: '하남문화예술회관', poster: 'PF_PF305737_261109_123809.gif' },
      { id: 'PF301272', rank: 7, title: '3DIVA CONCERT [의정부]', start: '2026-12-19', end: '2026-12-19', venue: '의정부예술의전당', poster: 'PF_PF301272_260918_112845.gif' },
      { id: 'PF307223', rank: 8, title: '반월시즌 송년음악회: 크리스마스 뮤지컬 갈라 [포천]', start: '2026-12-24', end: '2026-12-24', venue: '포천반월아트홀', poster: 'PF_PF307223_261123_144955.gif' },
      { id: 'PF305920', rank: 9, title: '빨래 [평택 남부]', start: '2026-12-19', end: '2026-12-19', venue: '평택시남부문예회관', poster: 'PF_PF305920_261110_103251.jpg' },
      { id: 'PF305395', rank: 10, title: '바둑이와 세리 [용인]', start: '2026-12-19', end: '2026-12-19', venue: '용인문화예술원', poster: 'PF_PF305395_261104_105402.gif' },
    ],
    콘서트: [
      { id: 'PF309240', rank: 1, title: '손태진 전국투어 콘서트: Bon Voyage [고양]', start: '2027-02-27', end: '2027-02-28', venue: '고양아람누리', poster: 'PF_PF309240_261218_130605.jpg' },
      { id: 'PF308835', rank: 2, title: '우리들의 발라드2 전국투어 콘서트 [성남]', start: '2027-02-27', end: '2027-02-27', venue: '성남아트센터', poster: 'PF_PF308835_261214_111155.gif' },
      { id: 'PF309109', rank: 3, title: '안성훈 & 진해성 콘서트: 투맨쇼 [성남]', start: '2027-02-13', end: '2027-02-13', venue: '성남아트센터', poster: 'PF_PF309109_261217_110716.gif' },
      { id: 'PF308034', rank: 4, title: 'COUNTDOWN FANTASY', start: '2026-12-31', end: '2026-12-31', venue: '킨텍스', poster: 'PF_PF308034_261202_143630.gif' },
      { id: 'PF308977', rank: 5, title: '우리들의 발라드2 전국투어 콘서트 [용인]', start: '2027-03-13', end: '2027-03-13', venue: '용인포은아트홀', poster: 'PF_PF308977_261215_133128.jpg' },
      { id: 'PF306284', rank: 6, title: 'WAVE of ECLIPSE [고양]', start: '2026-12-19', end: '2026-12-19', venue: '킨텍스', poster: 'PF_PF306284_261112_150728.jpg' },
      { id: 'PF309008', rank: 7, title: '우리들의 발라드2 전국투어 콘서트 [고양]', start: '2027-04-24', end: '2027-04-24', venue: '고양아람누리', poster: 'PF_PF309008_261215_143149.jpg' },
      { id: 'PF303493', rank: 8, title: '이찬원 콘서트: 찬스 감사제: 함께여서 찬란했습니다', start: '2026-12-18', end: '2026-12-20', venue: '킨텍스', poster: 'PF_PF303493_261015_151253.jpg' },
      { id: 'PF306699', rank: 9, title: 'FORESTELLA CONCERT, BEYOND: EDGE OF LIGHT [일산]', start: '2026-12-24', end: '2026-12-25', venue: '킨텍스', poster: 'PF_PF306699_261117_134224.jpg' },
      { id: 'PF301028', rank: 10, title: '무명전설 크리스마스 콘서트 [수원 (앵콜) ]', start: '2026-12-25', end: '2026-12-25', venue: '수원컨벤션센터', poster: 'PF_PF301028_260916_104910.gif' },
    ],
    클래식: [
      { id: 'PF308633', rank: 1, title: 'NIKKE ORCHESTRAL CONCERT: Echoes of Eternity', start: '2027-03-20', end: '2027-03-21', venue: '고양아람누리', poster: 'PF_PF308633_261209_155547.png' },
      { id: 'PF308950', rank: 2, title: '아람누리 신년음악회, 정명훈 & 정경화 KBS교향악단 [고양]', start: '2027-01-19', end: '2027-01-19', venue: '고양아람누리', poster: 'PF_PF308950_261221_112918.gif' },
      { id: 'PF308984', rank: 3, title: '화성예술의전당 신년 음악회: 시즌 오프닝 콘서트 with 국립심포니오케스트라', start: '2027-01-23', end: '2027-01-23', venue: '화성예술의전당', poster: 'PF_PF308984_261215_134532.gif' },
      { id: 'PF305984', rank: 4, title: '고양월드클래식, 고양-몽펠리에 페스티벌 오케스트라 with 백건우 [고양]', start: '2026-12-19', end: '2026-12-19', venue: '고양아람누리', poster: 'PF_PF305984_261110_142210.jpeg' },
      { id: 'PF307006', rank: 5, title: '지브리 & 디즈니 영화음악 FESTA [수원]', start: '2027-01-10', end: '2027-01-10', venue: '경기아트센터(구. 경기도문화의전당)', poster: 'PF_PF307006_261120_133343.gif' },
      { id: 'PF304242', rank: 6, title: '조수미 세계무대 데뷔 40주년 기념공연: Continuum [고양]', start: '2026-12-30', end: '2026-12-30', venue: '고양아람누리', poster: 'PF_PF304242_261023_101508.gif' },
      { id: 'PF299537', rank: 7, title: '파리나무십자가소년합창단 특별초청 공연 [성남]', start: '2026-12-22', end: '2026-12-22', venue: '성남아트센터', poster: 'PF_PF299537_260827_142753.gif' },
      { id: 'PF303629', rank: 8, title: '류이치 사카모토 트리뷰트 콘서트 [성남]', start: '2026-12-23', end: '2026-12-23', venue: '성남아트센터', poster: 'PF_PF303629_261016_145047.gif' },
      { id: 'PF303460', rank: 9, title: '크리스마스 콘서트: 유키 구라모토와 친구들 [용인]', start: '2026-12-26', end: '2026-12-26', venue: '용인포은아트홀', poster: 'PF_PF303460_261015_140421.gif' },
      { id: 'PF303297', rank: 10, title: 'BAC 특별기획: 파리나무십자가 소년합창단 [부천]', start: '2026-12-19', end: '2026-12-19', venue: '부천아트센터', poster: 'PF_PF303297_261014_132906.jpg' },
    ],
    무용: [
      { id: 'PF307946', rank: 1, title: 'GRAVITY [고양]', start: '2026-12-18', end: '2026-12-20', venue: '고양아람누리', poster: 'PF_PF307946_261202_101202.gif' },
      { id: 'PF303363', rank: 2, title: 'BAC 특별기획, 호두까기인형', start: '2026-12-27', end: '2026-12-27', venue: '부천아트센터', poster: 'PF_PF303363_261014_165855.gif' },
      { id: 'PF307431', rank: 3, title: '김포아트홀 크리스마스 특별기획공연: 호두까기 인형', start: '2026-12-24', end: '2026-12-25', venue: '김포아트홀', poster: 'PF_PF307431_261125_133121.gif' },
      { id: 'PF307701', rank: 4, title: '정형일 Ballet Creative, 호두까기 인형 [경기 광주]', start: '2026-12-17', end: '2026-12-17', venue: '광주시문화예술의전당 (구. 남한산성아트홀)', poster: 'PF_PF307701_261127_151948.gif' },
      { id: 'PF308465', rank: 5, title: '신아위: ORDER IN CHAOS [수원]', start: '2026-12-30', end: '2026-12-30', venue: '경기아트센터(구. 경기도문화의전당)', poster: 'PF_PF308465_261208_114045.gif' },
    ],
    연극: [
      { id: 'PF307282', rank: 1, title: '사랑해 엄마 [부천]', start: '2027-01-30', end: '2027-01-31', venue: '부천시민회관', poster: 'PF_PF307282_261123_171603.gif' },
      { id: 'PF307959', rank: 2, title: '사랑해 엄마 [평택]', start: '2027-01-16', end: '2027-01-17', venue: '평택아트센터', poster: 'PF_PF307959_261202_104512.gif' },
      { id: 'PF309079', rank: 3, title: '늘근도둑이야기 [이천]', start: '2027-01-30', end: '2027-01-30', venue: '이천아트홀', poster: 'PF_PF309079_261216_140757.gif' },
      { id: 'PF307636', rank: 4, title: '친정엄마와 2박3일 [부천]', start: '2027-02-19', end: '2027-02-20', venue: '부천시민회관', poster: 'PF_PF307636_261127_105551.gif' },
      { id: 'PF302165', rank: 5, title: '친정엄마와 2박3일 [고양]', start: '2026-12-19', end: '2026-12-20', venue: '고양어울림누리', poster: 'PF_PF302165_260930_152920.jpg' },
      { id: 'PF301550', rank: 6, title: '보잉보잉 [수원]', start: '2026-11-07', end: '2026-12-27', venue: 'KBS 수원아트홀', poster: 'PF_PF301550_261120_144014.gif' },
      { id: 'PF308961', rank: 7, title: '우석훈코미디단편선 [고양]', start: '2027-01-08', end: '2027-01-10', venue: '고양아람누리', poster: 'PF_PF308961_261215_111615.gif' },
      { id: 'PF305510', rank: 8, title: '미안해 아빠 [수원]', start: '2027-01-01', end: '2027-03-01', venue: 'KBS 수원아트홀', poster: 'PF_PF305510_261105_103849.png' },
      { id: 'PF305511', rank: 9, title: '꽃의 비밀 [고양]', start: '2027-01-23', end: '2027-01-24', venue: '고양어울림누리', poster: 'PF_PF305511_261105_104336.png' },
      { id: 'PF304175', rank: 10, title: '꽃의 비밀 [용인]', start: '2026-12-19', end: '2026-12-20', venue: '용인시평생학습관 (여성회관)', poster: 'PF_PF304175_261022_134249.gif' },
    ],
  },
  인천: {
    뮤지컬: [
      { id: 'PF309359', rank: 1, title: '두 도시 이야기 [인천]', start: '2027-02-20', end: '2027-02-21', venue: '인천문화예술회관', poster: 'PF_PF309359_261221_144840.gif' },
      { id: 'PF301439', rank: 2, title: '광화문 연가 [인천]', start: '2026-12-19', end: '2026-12-20', venue: '인천문화예술회관', poster: 'PF_PF301439_260921_143643.gif' },
      { id: 'PF304911', rank: 3, title: '당신만이 [부평]', start: '2026-12-12', end: '2026-12-23', venue: '부평아트센터', poster: 'PF_PF304911_261030_121144.jpg' },
      { id: 'PF303902', rank: 4, title: '사랑을 노래한 시 [인천]', start: '2026-12-04', end: '2026-12-20', venue: '신포아트홀', poster: 'PF_PF303902_261020_141505.jpg' },
    ],
    콘서트: [
      { id: 'PF309087', rank: 1, title: 'EVAN FAN LIVE: EVERLASTING IN KOREA', start: '2027-01-30', end: '2027-01-31', venue: '네이버 아레나 앳 인스파이어(구. 인스파이어 엔터테인먼트 리조트)', poster: 'PF_PF309087_261216_144316.gif' },
      { id: 'PF304185', rank: 2, title: '요네즈 켄시 내한공연', start: '2027-01-14', end: '2027-01-17', venue: '네이버 아레나 앳 인스파이어(구. 인스파이어 엔터테인먼트 리조트)', poster: 'PF_PF304185_261022_135940.gif' },
      { id: 'PF308949', rank: 3, title: '우리들의 발라드2 전국투어 콘서트 [인천]', start: '2027-03-06', end: '2027-03-06', venue: '인천문화예술회관', poster: 'PF_PF308949_261215_104331.jpg' },
      { id: 'PF301684', rank: 4, title: '조용필 & 위대한탄생 콘서트 [인천]', start: '2027-01-09', end: '2027-01-09', venue: '송도컨벤시아', poster: 'PF_PF301684_260923_133218.jpg' },
      { id: 'PF309198', rank: 5, title: '김건모. 35TH ANNIVERSARY LIVE TOUR [인천]', start: '2027-03-06', end: '2027-03-06', venue: '인천남동체육관', poster: 'PF_PF309198_261217_163444.jpg' },
      { id: 'PF303398', rank: 6, title: '영탁 단독 콘서트: TAK SHOW5 [인천]', start: '2026-12-19', end: '2026-12-20', venue: '인천남동체육관', poster: 'PF_PF303398_261015_103548.jpg' },
      { id: 'PF307355', rank: 7, title: 'FLY TO THE SKY TOUR: Ⅱ [인천]', start: '2027-01-23', end: '2027-01-24', venue: '인천문화예술회관', poster: 'PF_PF307355_261124_141031.jpg' },
      { id: 'PF301500', rank: 8, title: 'GUMMY Tour Concert : LOVE [인천]', start: '2026-12-31', end: '2026-12-31', venue: '송도컨벤시아', poster: 'PF_PF301500_260921_171333.gif' },
      { id: 'PF303202', rank: 9, title: '히어로 락 페스티벌 [인천]', start: '2026-12-18', end: '2026-12-20', venue: '송도컨벤시아', poster: 'PF_PF303202_261013_142703.jpg' },
      { id: 'PF306578', rank: 10, title: '한로로 5th 단독콘서트: 물음표', start: '2027-01-02', end: '2027-01-03', venue: '네이버 아레나 앳 인스파이어(구. 인스파이어 엔터테인먼트 리조트)', poster: 'PF_PF306578_261116_161238.gif' },
    ],
    클래식: [
      { id: 'PF309227', rank: 1, title: 'ACI 신년음악회, 빈 요한 슈트라우스 오케스트라 [인천]', start: '2027-01-20', end: '2027-01-20', venue: '아트센터 인천', poster: 'PF_PF309227_261218_113027.gif' },
      { id: 'PF309094', rank: 2, title: '제452회 인천시립교향악단 정기연주회: 인천시향의 말러, IPO Mahler Project Ⅴ', start: '2027-02-27', end: '2027-02-27', venue: '아트센터 인천', poster: 'PF_PF309094_261217_100935.jpg' },
      { id: 'PF309091', rank: 3, title: '제451회 인천시립교향악단 정기연주회: 새해음악회', start: '2027-01-29', end: '2027-01-29', venue: '인천문화예술회관', poster: 'PF_PF309091_261217_100332.jpg' },
      { id: 'PF309160', rank: 4, title: '제455회 인천시립교향악단 정기연주회: 인천시향의 말러 [인천]', start: '2027-06-12', end: '2027-06-12', venue: '아트센터 인천', poster: 'PF_PF309160_261217_142829.jpg' },
      { id: 'PF303207', rank: 5, title: '지브리가 건네는 크리스마스의 선물 [인천]', start: '2026-12-20', end: '2026-12-20', venue: '아트센터 인천', poster: 'PF_PF303207_261013_143857.gif' },
      { id: 'PF309187', rank: 6, title: '제459회 인천시립교향악단 정기연주회: 라흐마니노프와 차이콥스키', start: '2027-11-18', end: '2027-11-18', venue: '아트센터 인천', poster: 'PF_PF309187_261217_152259.png' },
      { id: 'PF309157', rank: 7, title: '제454회 인천시립교향악단 정기연주회: 베토벤과 인천시향 [인천]', start: '2027-05-21', end: '2027-05-21', venue: '아트센터 인천', poster: 'PF_PF309157_261217_142019.jpg' },
      { id: 'PF309179', rank: 8, title: '제458회 인천시립교향악단 정기연주회: 인천시향의 브람스', start: '2027-10-22', end: '2027-10-22', venue: '아트센터 인천', poster: 'PF_PF309179_261217_150106.png' },
      { id: 'PF303372', rank: 9, title: '나의 아저씨가 들려주는 크리스마스의 선율 [인천]', start: '2026-12-24', end: '2026-12-25', venue: '인천문화예술회관', poster: 'PF_PF303372_261014_173035.gif' },
      { id: 'PF309165', rank: 10, title: '제456회 인천시립교향악단 정기연주회: 드보르자크와 드뷔시 [인천]', start: '2027-07-23', end: '2027-07-23', venue: '아트센터 인천', poster: 'PF_PF309165_261217_143605.jpg' },
    ],
    무용: [
      { id: 'PF305825', rank: 1, title: '해설이 있는 발레, 호두까기 인형 [인천]', start: '2026-12-22', end: '2026-12-22', venue: '인천수봉문화회관', poster: 'PF_PF305825_261109_151556.jpg' },
      { id: 'PF307940', rank: 2, title: '인천시립무용단 연말 기획: Dancer\'s Playlist [인천]', start: '2026-12-18', end: '2026-12-19', venue: '인천문화예술회관', poster: 'PF_PF307940_261201_143314.jpg' },
      { id: 'PF309041', rank: 3, title: '불안정한 지반, 조건의 땅에서 [인천]', start: '2026-12-27', end: '2026-12-27', venue: '인천아트플랫폼', poster: 'PF_PF309041_261216_111440.jpg' },
    ],
    연극: [
      { id: 'PF307243', rank: 1, title: '크리스마스 특별공연, 이프온리 [인천]', start: '2026-12-25', end: '2026-12-25', venue: '청라복합문화센터 블루노바홀', poster: 'PF_PF307243_261123_153418.gif' },
      { id: 'PF306778', rank: 2, title: '나잇나잇 (NIGHT NIGHT) [인천]', start: '2026-12-26', end: '2026-12-26', venue: '문학시어터', poster: 'PF_PF306778_261118_110425.jpg' },
      { id: 'PF307797', rank: 3, title: '264 [인천]', start: '2026-12-19', end: '2026-12-20', venue: '인천아트플랫폼', poster: 'PF_PF307797_261130_144420.jpg' },
      { id: 'PF306842', rank: 4, title: '인생 2장 (Chapter Two) [인천]', start: '2026-12-24', end: '2026-12-27', venue: '떼아뜨르 다락 소극장', poster: 'PF_PF306842_261209_131556.gif' },
      { id: 'PF307466', rank: 5, title: '스크루지: 크리스마스 캐롤 [인천]', start: '2026-12-05', end: '2026-12-27', venue: 'P&F 씨어터', poster: 'PF_PF307466_261125_150631.jpg' },
      { id: 'PF309212', rank: 6, title: '사랑: 소묘 [인천]', start: '2026-12-18', end: '2026-12-19', venue: '문학시어터', poster: 'PF_PF309212_261218_103316.jpg' },
    ],
  },
}

/** 집계 기간(예매일 기준)과 KOPIS 최종 게시 시각 — 화면에 그대로 보여 준다. */
export const SHOW_RANKING_PERIOD = '12/13~12/19'
export const SHOW_RANKING_PUBLISHED_AT = '2026.12.25 17:32'
export const SHOW_RANKING_SOURCE_URL = 'https://kopis.or.kr/por/boxoffice/boxoffice.do?menuId=MNU_000024'

const KOPIS = 'https://kopis.or.kr'
/** 줄인 그림(가로 256px, 12~20KB) — KOPIS 가 자기 화면에 쓰는 것과 같은 길이다. 원본은 0.06~2MB 라 그대로 쓰지 않는다. */
export const showPosterUrl = (s: Show) =>
  `${KOPIS}/_next/image?url=${encodeURIComponent(`/upload/pfmPoster/${s.poster}`)}&w=256&q=75`
/** 줄인 그림을 못 받으면 원본으로 한 번 더 */
export const showPosterFallbackUrl = (s: Show) => `${KOPIS}/upload/pfmPoster/${s.poster}`
export const showInfoUrl = (s: Show) => `${KOPIS}/por/db/pblprfr/pblprfrView.do?menuId=MNU_00020&mt20Id=${s.id}`
