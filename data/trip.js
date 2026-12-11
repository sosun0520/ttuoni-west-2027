/* 여행 공통 데이터: 날짜 목록·가족·예약 상태.
   날짜·시각은 현지 날짜 문자열로 보관한다(시간대 변환 없음).
   status: booked 예매 완료 · onsite 현장 발권 · target 목표 회차 · pending 확인 중 · free 무료·예약 없음 · none 예약 없음 · unverified 확인 필요
   개인 예약번호·메일 원문은 넣지 않는다. 입장 QR·바코드는 images/qr/에 두고 qr 필드로 연결한다(가족 전용, 사용자 결정 2026-12-10). */
window.TRIP = window.TRIP || {};
TRIP.calendar = [
  ["d10","2027-01-10","일","벌링게임"],["d11","2027-01-11","월","벌링게임"],["d12","2027-01-12","화","펠턴"],
  ["d13","2027-01-13","수","라스베이거스"],["d14","2027-01-14","목","라스베이거스"],["d15","2027-01-15","금","데스밸리"],
  ["d16","2027-01-16","토","데스밸리"],["d17","2027-01-17","일","LA"],["d18","2027-01-18","월","LA"],
  ["d19","2027-01-19","화","LA"],["d20","2027-01-20","수","몬터레이"],["d21","2027-01-21","목","몬터레이·카멜"],
  ["d22","2027-01-22","금","생활권 탐방·하프문 베이"],["d23","2027-01-23","토","샌프란시스코"],
  ["d24","2027-01-24","일","샌프란시스코"],["d25","2027-01-25","월","귀국"]
];
TRIP.family = { adults: 2, kids: 2, note: "엄마·아빠·서빈(8세)·온이(3세)" };
TRIP.bookings = {
  keIn:     { qr: [["images/qr/ke-yoonsun.webp", "엄마"], ["images/qr/ke-seobin.webp", "서빈"], ["images/qr/ke-seoon.webp", "온이"]], status: "booked", title: "대한항공 · SFO 도착", slot: "1/10 14:30 SFO 도착", note: "현지 시각 기준이에요." },
  train:    { status: "onsite", title: "로어링 캠프 레드우드 기차", slot: "당일 운행·빈자리 확인 후 역에서 표 구매", note: "11:30에 아이들 컨디션과 빈자리를 확인해요.", link: ["운영사 운행 달력", "https://fareharbor.com/embeds/book/roaringcamp/items/85798/?date=2027-01-12"] },
  hoover:   { qr: [["images/qr/hoover.png", "주문 QR · 3명"]], status: "booked", title: "후버댐 발전소 투어", slot: "10:30 목표 · 표에는 09:00으로 적혀 있지만 그날 아무 때나 입장 가능", people: "3매", note: "방문자센터 안 매표소에서 QR을 보여 주고 표로 바꿔요(09:00–15:45). 해설 대본(발전소·댐 투어 공용)은 메일로 받아 두었어요. 더 긴 댐 투어는 현장에서만 팔고 살 때 가장 빠른 시간으로 배정돼요." },
  oshow:    { qr: [["images/qr/oshow-1.png", "G15"], ["images/qr/oshow-2.png", "G16"], ["images/qr/oshow-3.png", "G17"], ["images/qr/oshow-4.png", "G18"], ["images/qr/oshow-mail.webp", "나이 확인 메일"]], status: "booked", title: "벨라지오 O쇼", slot: "1/14 18:30 · Category B", people: "4매 · Section 102 / Row G / Seats 15–18", note: "입장 시 바코드 제시(개인 예매 메일). 백팩과 외부 음식은 반입할 수 없어요." },
  nhm:      { qr: [["images/qr/nhm.png", "주문 QR · 4명"]], status: "booked", title: "LA 자연사박물관 일반입장", slot: "09:30", people: "성인 2 · 어린이 2 · $50", note: "안내데스크에서 초록색 공룡 Gnatalie부터 관람해요." },
  airspace: { qr: [["images/qr/airspace-1.png", "1 / 4"], ["images/qr/airspace-2.png", "2 / 4"], ["images/qr/airspace-3.png", "3 / 4"], ["images/qr/airspace-4.png", "4 / 4"]], status: "booked", title: "우주항공센터 입장", slot: "13:00", people: "가족 4인 · $16", note: "Samuel Oschin Air & Space Center" },
  tower:    { qr: [["images/qr/tower-1.png", "1 / 4"], ["images/qr/tower-2.png", "2 / 4"], ["images/qr/tower-3.png", "3 / 4"], ["images/qr/tower-4.png", "4 / 4"]], status: "booked", title: "Shuttle Launch Tower Elevator", slot: "14:15", people: "가족 4인 · $40", note: "엔데버 옆 엘리베이터 대기열은 직원에게 확인해요." },
  getty:    { status: "pending", title: "게티 시간 지정 무료 입장권", slot: "4매 필요", note: "1/19 10:00 무료 입장권 4매를 예약해야 해요. 날짜는 매일 새로 열리고 최대 6주 전부터 예약할 수 있어요. 아직 1/19가 안 열렸으면 매일 다시 확인해요. 그리피스 전시·공개 망원경은 예약 없이 이용해요.", link: ["게티 관람·예약", "https://www.getty.edu/visit/center/"] },
  seacenter:{ status: "onsite", title: "샌타바버라 씨 센터 입장권", slot: "현장 구매", note: "도착해서 매표소에서 사요. 가족 4인 $60 예상. 어린이 활동책과 스티커 제공 여부는 회신 대기 중이에요.", link: ["씨 센터 운영·요금", "https://www.sbnature.org/visit/hours"] },
  eseal:    { status: "free", title: "코끼리물범 해변", note: "무료 · 예약 불필요.", link: ["코끼리물범 실시간 웹캠", "https://elephantseal.org/live-view/"] },
  aquarium: { qr: [["images/qr/aquarium-2.png", "성인"], ["images/qr/aquarium-3.png", "성인"], ["images/qr/aquarium-4.png", "어린이 5–17세"], ["images/qr/aquarium-1.png", "4세 이하"]], status: "booked", title: "몬터레이 수족관", slot: "1/21 10:00 입장", people: "입장권 4장", note: "입장권 상세는 개인 예매 메일에서 확인해요.", link: ["공식 프로그램 안내", "https://www.montereybayaquarium.org/visit/schedule"] },
  otter:    { status: "target", title: "해달 먹이 주기", slot: "10:30 목표 시간", note: "오전 시간이 없으면 15:30 시간을 보고 카멜 일정을 줄여요." },
  academy:  { qr: [["images/qr/academy-onni.png", "온이"]], status: "booked", title: "캘리포니아 과학 아카데미 입장", slot: "엄마·아빠·서빈 C3 CityPASS · 온이 개별권", people: "4명 · 온이 어린이 입장권 1매($39) 구매 완료", note: "엄마·아빠·서빈은 시티패스 QR, 온이는 이 QR을 보여 줘요. 아카데미는 따로 예약 없이 입장해요. Timescapes는 일반입장에 포함되고 당일 로비 QR로 좌석을 예약해요.", link: ["1/23 아카데미 공식 달력", "https://calendar.calacademy.org/day/2027-01-23"] },
  deyoung:  { status: "free", title: "드영 미술관 하몬 전망대", slot: "토 09:30–16:30 운영", note: "무료 · 티켓 불필요. 9층 전망대만 올라가고 미술관 전시는 보지 않아요." },
  cablecar: { status: "free", title: "케이블카 박물관", note: "무료 · 예약 불필요. 케이블카는 편도 운임 별도, 사전 예약 불필요." },
  maritime: { status: "free", title: "해양역사공원 방문자센터", slot: "10:15 방문 목표", note: "무료 · 예약 불필요 · 주니어 레인저 활동지 지참." },
  explora:  { qr: [["images/qr/explora-1.png", "표 1"], ["images/qr/explora-2.png", "표 2"], ["images/qr/explora-3.png", "표 3"]], status: "booked", title: "익스플로라토리움", slot: "1/24 일요일 · 하루 종일 입장 가능 · 12:00 개관", people: "3매 · 성인 2 · 어린이 1(서빈) · 온이 무료", note: "C3 CityPASS로 예약 완료. 매표소를 지나 바로 있는 입구에서 이 QR을 보여 줘요.", link: ["입장 안내", "https://www.exploratorium.edu/visit"] },
  cruise:   { qr: [["images/qr/cruise-1.png", "표 1"], ["images/qr/cruise-2.png", "표 2"], ["images/qr/cruise-3.png", "표 3"]], status: "booked", title: "블루앤골드 플리트 · 샌프란시스코 베이 크루즈", slot: "1/24 15:30 출항 · Pier 39 West Marina(Gate 3·4)", people: "3매 · 성인 2 · 어린이 1(서빈) · 온이 무료", note: "C3 CityPASS로 예약 완료. 피어 39 탑승 줄에서 이 QR을 보여 줘요. 약 60분 · 좋은 자리를 잡으려면 출항 15분 전까지 도착. 시간 변경·취소는 하루 전까지만 돼요.", link: ["운항 시간표", "https://blueandgoldfleet.com/schedule/"] },
  keOut:    { qr: [["images/qr/ke-yoonsun.webp", "엄마"], ["images/qr/ke-seobin.webp", "서빈"], ["images/qr/ke-seoon.webp", "온이"]], status: "booked", title: "대한항공 KE 024", slot: "1/25 11:45 SFO 출발 → 1/26 17:40 인천 T2", note: "SFO 국제선 A 출발 · 각 공항 현지 시각 · 비행시간 12시간 55분" }
};
TRIP.days = TRIP.days || {};

/* 샌프란시스코 C3 CityPASS · 1/23–1/24 공용 패스 카드 */
TRIP.c3pass = {
  status: "booked", title: "San Francisco C3 CityPASS",
  qr: [["images/qr/c3-1.png", "엄마"], ["images/qr/c3-2.png", "아빠"], ["images/qr/c3-3.png", "서빈"]],
  slot: "KKday 예매 · 1/23 첫 사용, 그날부터 9일간",
  people: "3매 · 성인 2(엄마·아빠) · 어린이 1(서빈)",
  note: "1/23 과학 아카데미 · 1/24 익스플로라토리움 · 1/24 블루앤골드 베이 크루즈. 입장할 때 휴대폰 바우처 QR과 여권을 함께 보여 줘요. 온이는 익스플로라토리움·크루즈 무료이고, 아카데미 표는 따로 사 두었어요.",
  links: [["예약 관리", "https://my.citypass.com"]]
};
/* 숙소 체크아웃하는 날 */
TRIP.checkout = ["d12", "d13", "d15", "d17", "d20", "d21", "d23", "d25"];
/* 첫 화면(전체 일정): 날짜별 이동 한 줄과 전체 지도에 찍을 곳 */
TRIP.moves = {
  d10: "SFO 도착 → 벌링게임", d11: "벌링게임 · 시차 적응", d12: "벌링게임 → 펠턴 → 베이커즈필드",
  d13: "베이커즈필드 → 캘리코 → 라스베이거스", d14: "라스베이거스 → 후버댐 → 라스베이거스",
  d15: "라스베이거스 → 애시 메도스 → 데스밸리", d16: "데스밸리 안 · 배드워터 → 모래언덕", d17: "데스밸리 → LA",
  d18: "LA · 자연사박물관 → 과학박물관", d19: "LA · 게티 센터 → 그리피스 천문대", d20: "LA → 샌타바버라 → 코끼리물범 해변 → 몬터레이",
  d21: "몬터레이 → 카멜 → 팔로알토", d22: "로스알토스 → 구글 → 스탠퍼드 → 하프문 베이", d23: "팔로알토 → 샌프란시스코 → 벌링게임",
  d24: "벌링게임 → 샌프란시스코", d25: "벌링게임 → SFO → 인천"
};
TRIP.overview = {
  bounds: { n: 38.1, s: 33.7, w: -123.45, e: -113.95 }, src: "images/map-trip-v2.webp", skip: ["d14", "d16", "d18", "d19", "d23", "d24"],
  paths: {
    d15: [[36.1126,-115.1767],[36.06,-115.30],[36.08,-115.55],[36.15,-115.80],[36.2083,-115.9839],[36.30,-116.12],[36.4240,-116.3220],[36.30,-116.41],[36.33,-116.55],[36.37,-116.66],[36.4204,-116.8102],[36.457,-116.866]],
    d17: [[36.457,-116.866],[36.53,-116.95],[36.606,-117.146],[36.45,-117.24],[36.38,-117.31],[36.36,-117.40],[36.339,-117.468],[36.355,-117.556],[36.36,-117.70],[36.37,-117.86],[36.49,-117.87],[36.58,-118.04],[36.606,-118.063],[36.45,-118.02],[36.282,-118.005],[36.05,-117.95],[35.81,-117.87],[35.63,-117.88],[35.48,-117.93],[35.373,-117.993],[35.20,-118.10],[35.052,-118.174],[34.90,-118.16],[34.69,-118.14],[34.58,-118.12],[34.49,-118.32],[34.37,-118.47],[34.27,-118.45],[34.15,-118.30],[34.052,-118.244]]
  },
  pins: [
    { at: "burlingame", name: "샌프란시스코 일대", when: "1/10–11 · 1/22–25", day: "d10", side: "e" },
    { at: "felton", name: "펠턴", when: "1/12", day: "d12", side: "w" },
    { at: "monterey", name: "몬터레이", when: "1/20–21", day: "d20", side: "w" },
    { at: "bakersfield", name: "베이커즈필드", when: "1/12–13", day: "d12", side: "e" },
    { at: "calico", name: "캘리코", when: "1/13", day: "d13", side: "s" },
    { at: "bellagio", name: "라스베이거스", when: "1/13–14", day: "d13", side: "n" },
    { at: "furnace", name: "데스밸리", when: "1/15–17", day: "d15", side: "n" },
    { at: "la", name: "LA", when: "1/17–19", day: "d17", side: "e" },
    { at: "stearns", name: "샌타바버라", when: "1/20", day: "d20", side: "w" },
    { at: "esealbeach", name: "코끼리물범 해변", when: "1/20", day: "d20", side: "w" }
  ]
};

/* 전체 일정 요약: 운전 거리는 날짜별 경로를 이어 잰 대략값 */
TRIP.summary = {
  km: "3,000", kmApprox: true, kmNote: "서울에서 하노이와 괌 사이쯤 되는 거리", lead: "후버댐, 데스밸리, 게티 센터, 몬터레이 수족관, 금문교 크루즈까지 ",
  sights: ["헨리 코웰 레드우드","테하차피 루프","캘리코","세븐 매직 마운틴스","스피어","후버댐","미드호 방문자센터","라스베이거스 스트립","O쇼","애시 메도스","단테스 뷰","자브리스키 포인트","배드워터","내추럴 브리지","아티스트 팔레트","메스키트 모래언덕","파더 크롤리 전망대","앨라배마 힐스","레드록 캐니언","자연사박물관","캘리포니아 사이언스 센터","게티 센터","그리피스 천문대","스턴스 워프","코끼리물범 해변","몬터레이 수족관","카멜 마을","카멜 비치","구글 방문자센터","스탠퍼드 대학교","피츠제럴드 해양보호구역","필러 포인트 항구","캘리포니아 과학 아카데미","케이블카 박물관","케이블카","재팬타운","해양역사공원","익스플로라토리움","금문교 크루즈","피어 39"],
  stays: [["벌링게임",2],["베이커즈필드",1],["라스베이거스",2],["데스밸리",2],["LA",3],["몬터레이",1],["팔로알토",2],["벌링게임",2]]
};

window.TRIP.qrPrivate = "https://claude.ai/artifact/97ejGMT1XrBLAqtKrhRnev";
