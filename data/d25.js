/* DAY 16 · 1/25 · 벌링게임 → SFO → 인천 */
TRIP.days.d25 = {
  id: "d25", no: 16, date: "2027-01-25", dow: "월요일", city: "귀국", title: "벌링게임 → SFO → 인천",
  cover: { src: "images/p-ke.webp", alt: "SFO 활주로의 대한항공 여객기", url: "https://commons.wikimedia.org/wiki/File:Korean_Air_Lines,_Boeing_777-3B5(ER),_HL8217_-_Air_China,_Boeing_747-89L,_B-2481.jpg", info: "https://en.wikipedia.org/wiki/Korean_Air" },
  rows: [
    { t: "06:45", title: "기상·간단한 조식", desc: "전날 챙긴 빵·과일" },
    { t: "07:15–07:30", title: "체크아웃·짐 싣기", desc: "여권 4개·기내 가방·캐리어 4개" },
    { t: "07:30", title: "벌링게임 출발", desc: "숙소에서 바로 렌터카 반납하는 곳으로 가요" },
    { t: "07:50–08:20", title: "렌터카 반납", desc: "예약서의 반납 장소·카시트·차량 속 짐 확인" },
    { t: "08:20–08:45", title: "국제선 터미널 이동", desc: "AirTrain 블루라인 → International Terminal A" },
    { t: "08:45–09:30", title: "체크인·수하물 위탁", desc: "08:45까지 체크인 구역 도착 목표 · 국제선 A 출발층 Level 3" },
    { t: "09:30 전후", title: "보안검색·탑승구 이동", desc: "검색 후 화장실·물·간식" },
    { t: "탑승권 기준", title: "탑승", desc: "현장 안내에 맞춰 탑승구 대기" },
    { t: "11:45", title: "대한항공 KE 024 출발", desc: "SFO 국제선 A 출발 · 1월 26일 17:40 인천 T2 도착", fixed: true, booking: "keOut" }
  ],
  sections: [
    { type: "parking", label: "주차", lots: [{ n: "SFO 렌터카 반납", fee: "주차비 없음", d: "차를 반납하고 AirTrain 블루라인으로 국제선 터미널 A에 가요", q: "SFO Rental Car Center, 780 N McDonnell Rd, San Francisco, CA" }] },
    { type: "guide", label: "출국 안내", text: ["출발 · SFO 11:45 · 1월 25일 월요일 · 샌프란시스코 국제선 A", "도착 · ICN 17:40 (+1일) · 1월 26일 화요일 · 인천 제2여객터미널", "각 공항 현지 시각 · 비행시간 12시간 55분"] },
    { type: "prep", label: "준비·주의", cards: [
      { n: "준비물", items: [
        ["짐", "여권 4개, 캐리어 4개, 카시트를 나가기 전에 다시 세어 봐요."],
        ["기내 가방", "액체는 100ml 이하만 넣어요. 보조배터리는 꼭 기내 가방에 넣어요."],
        ["아이들", "긴 비행이라 여벌 옷, 간식, 놀거리를 챙겨요."] ] },
      { n: "주의", items: [
        ["렌터카 반납", "반납 장소와 배터리를 몇 %까지 채워 반납해야 하는지 확인해요."] ] } ], text: [],
      links: [["SFO 대한항공 터미널 안내", "https://www.flysfo.com/ko/passengers/flight-info/airlines-sfo/korean-air-daehanhanggong"], ["SFO 렌터카 반납 안내", "https://www.flysfo.com/passengers/ground-transportation/rental-cars"]] },
    { type: "photos", label: "사진", items: [
      { src: "images/d10-rental.webp", cap: "SFO 렌터카 반납 센터", info: "https://www.flysfo.com/passengers/ground-transportation/rental-cars" },
      { src: "images/d10-airtrain.webp", cap: "SFO AirTrain", info: "https://en.wikipedia.org/wiki/AirTrain_(San_Francisco_International_Airport)" },
      { src: "images/p-sfoint.webp", cap: "SFO 국제선 터미널", info: "https://en.wikipedia.org/wiki/San_Francisco_International_Airport", url: "https://commons.wikimedia.org/wiki/File:San_Francisco_International_Airport_-_April_2018_(0337).jpg" },
      { src: "images/p-ke.webp", cap: "대한항공 여객기", info: "https://en.wikipedia.org/wiki/Korean_Air", url: "https://commons.wikimedia.org/wiki/File:Korean_Air_Lines,_Boeing_777-3B5(ER),_HL8217_-_Air_China,_Boeing_747-89L,_B-2481.jpg" },
      { src: "images/p-sfosunset.webp", cap: "SFO 이륙", info: "https://en.wikipedia.org/wiki/San_Francisco_International_Airport", url: "https://commons.wikimedia.org/wiki/File:Boeing_757_takeoff_after_dusk_(7256191504).jpg" }
    ] }
  ]
};
