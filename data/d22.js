/* DAY 13 · 1/22 · 구글 → 스탠퍼드 → 피츠제럴드 → 하프문 베이 */
TRIP.days.d22 = {
  id: "d22", no: 13, date: "2027-01-22", dow: "금요일", city: "생활권 탐방·하프문 베이", title: "구글 → 스탠퍼드 → 피츠제럴드 → 하프문 베이",
  cover: { src: "images/v-hmb.webp", alt: "하프문 베이 해안 절벽", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/vc_halfmoonbay_st_rf_586994572_1280x640.jpg", info: "https://en.wikipedia.org/wiki/Half_Moon_Bay,_California" },
  rows: [
    { t: "08:30", title: "기상·조식" },
    { t: "09:30–10:30", place: "losaltos", desc: "학교·주택가·통학 환경 · 학교는 밖에서만 보고 어린이 도서관은 여유가 있을 때만" },
    { t: "10:30–11:00", place: "losaltosdt", desc: "생활 편의시설·마트" },
    { t: "11:20–12:50", place: "google", desc: "건축·야외 설치미술·Google Store·구글 카페 점심 · 예약 없이 관람 · 어린이 워크숍·행사는 방문 전 확인" },
    { t: "13:10–13:45", place: "stanford", desc: "메인 쿼드와 메모리얼 교회를 걷고 후버 타워를 밖에서 봐요 · 후버 타워 전망대는 1월 25일까지 닫혀 있어 올라갈 수 없어요" },
    { t: "13:45–14:45", title: "피츠제럴드 이동", desc: "스탠퍼드에서 바로 출발 · 운전과 주차 약 1시간" },
    { t: "14:45–16:45", place: "fitzgerald", desc: "사이프러스 숲 산책·물이 빠지며 드러난 조간대 관찰 · 바위 웅덩이로 내려가는 경사로가 닫혀 있어서, 해안 산책로를 따라 약 500m 걸어가 Seal Cove 계단으로 내려가요 · 저조 16:51(약 −0.48m) · 겨울 오후에 드는 큰 썰물이라 바위 웅덩이가 넓게 드러나 불가사리·말미잘·게를 보기 좋아요 · 겨울에는 17:00에 문을 닫아서 16:45에 주차장으로 걸어 나와요" },
    { t: "16:50–17:00", title: "필러 포인트 항구 이동", desc: "차로 약 10분" },
    { t: "17:00–17:30", place: "pillarpoint", title: "항구 산책·일몰", desc: "방파제 쪽에서 17:23 전후 바다 위로 지는 해를 봐요 · 바람이 세면 차 안이나 식당에서 봐요" },
    { t: "17:30–18:30", place: "pillarpoint", title: "항구 해산물 저녁", desc: "식사 후 숙소 복귀" }
  ],
  legs: [
    { from: "losaltos", to: "losaltosdt", mode: "운전", time: "가까움" },
    { from: "losaltosdt", to: "google", mode: "운전", time: "약 20분", basis: "11:00 → 11:20" },
    { from: "google", to: "stanford", mode: "운전", time: "약 20분", basis: "12:50 → 13:10" },
    { from: "stanford", to: "fitzgerald", mode: "운전", time: "약 1시간", basis: "13:45 → 14:45 · 주차 포함" },
    { from: "fitzgerald", to: "pillarpoint", mode: "운전", time: "약 10분", basis: "16:50 → 17:00" }
  ],
  dir: "https://www.google.com/maps/dir/?api=1&origin=Los+Altos+CA&destination=Pillar+Point+Harbor+CA&waypoints=Downtown+Los+Altos%7CGoogle+Visitor+Experience+Mountain+View%7CStanford+Main+Quad%7CFitzgerald+Marine+Reserve&travelmode=driving",
  path: [[37.3685,-122.0976],[37.3794,-122.1141],[37.39,-122.09],[37.4114,-122.0772],[37.43,-122.11],[37.4274,-122.1697],[37.43,-122.20],[37.47,-122.28],[37.53,-122.34],[37.50,-122.40],[37.47,-122.43],[37.50,-122.48],[37.5226,-122.5153],[37.51,-122.50],[37.5020,-122.4820]],
  sections: [
    { type: "parking", label: "주차", lots: [{ g: "구글 방문자센터", k: "가까운 곳 · 무료", n: "Shoreline Lot C", fee: "무료", d: "꽉 차면 Alta Garage도 무료", q: "Shoreline Amphitheatre Parking Lot C, Mountain View, CA" }, { g: "스탠퍼드 대학교", k: "가까운 곳", n: "오벌 주변 방문자 주차", fee: "시간당 약 $4.46", d: "ParkMobile 앱이나 전화로 주차 구역 번호를 넣고 결제해요", q: "The Oval, Stanford, CA" }, { g: "피츠제럴드 해양보호구역", k: "가까운 곳 · 무료", n: "피츠제럴드 방문자 주차장", fee: "무료", q: "Fitzgerald Marine Reserve, 200 Nevada Ave, Moss Beach, CA" }, { g: "하프문 베이", k: "가까운 곳 · 무료", n: "필러 포인트 항구 주차장", fee: "무료", q: "Pillar Point Harbor Parking, Half Moon Bay, CA" }] },
    { type: "meals", label: "식사", groups: [
      { tag: "점심", detail: "11:20–12:50 · 구글 방문자센터", label: "확정", items: [
        { name: "Cafe @ Mountain View", photo: "images/food-googlecafe.webp", alt: "구글 스토어·카페 입구의 바람개비 조형물", rating: "4.3", ratingSrc: "구글", how: "매장 식사", meta: "구글 방문자센터 안 · 2000 N Shoreline Blvd · 금요일 09:00–18:00", desc: ["메뉴는 계절마다 바뀔 수 있어요."], kidsRec: "햄치즈 바게트, 그릴드 치즈, 버터 파마산 누들, 토마토 수프, 단호박 수프", menu: "https://visit.withgoogle.com/intl/ko_ALL/visitor-experience/cafe", menuLabel: "한국어 메뉴판", map: "https://www.google.com/maps/dir/?api=1&destination=Google+Visitor+Experience%2C+2000+N+Shoreline+Blvd%2C+Mountain+View%2C+CA" }
      ] },
      { tag: "저녁", detail: "17:30 · 필러 포인트 항구", items: [
        { name: "Barbara’s Fishtrap", photo: "images/food-fishtrap.webp", alt: "Barbara’s Fishtrap 피시앤칩스", rating: "4.5", ratingSrc: "구글", meta: "필러 포인트 항구 · 281 Capistrano Rd · 해산물 · 금요일 11:00–15:00, 16:00–21:00", desc: ["클램 차우더(빵 그릇 $13.95), 피시앤칩스 $19.95"], menu: "https://www.barbarasfishtrap.com/menu", map: "https://www.google.com/maps/dir/?api=1&destination=Barbara%27s+Fishtrap+Princeton" }
      ] }
    ] },
    { type: "map", label: "지도",
      original: { src: "images/d22-map-original.webp", alt: "로스알토스 → 다운타운 → 구글 → 스탠퍼드 → 피츠제럴드 → 필러 포인트 항구" } },
    { type: "guide", label: "관람 안내", cards: [
      { n: "구글 방문자센터", ko: ["구글플렉스", "https://ko.wikipedia.org/wiki/%EA%B5%AC%EA%B8%80%ED%94%8C%EB%A0%89%EC%8A%A4"], items: [
        ["볼거리", "구글 본사 옆에 있는 방문자센터예요. 지붕이 용 비늘 같은 태양광 패널로 덮여 있어요."],
        ["아이와", "구글 스토어에서 안드로이드 캐릭터 기념품을 구경해요."] ] },
      { n: "스탠퍼드 대학교", ko: ["스탠퍼드 대학교", "https://ko.wikipedia.org/wiki/%EC%8A%A4%ED%83%A0%ED%8D%BC%EB%93%9C_%EB%8C%80%ED%95%99%EA%B5%90"], items: [
        ["볼거리", "1891년에 문을 연 대학이에요. 붉은 기와지붕과 둥근 아치 복도가 이어진 메인 쿼드 안쪽에, 앞면을 금빛 모자이크로 꾸민 메모리얼 교회가 있어요."],
        ["아이와", "후버 타워는 높이 약 87m 시계탑이에요. 메인 쿼드에서 타워 꼭대기가 보이는 자리를 찾아 가족사진을 찍어요."] ] },
      { n: "피츠제럴드 해양보호구역", items: [
        ["볼거리", "썰물 때 드러나는 바위 웅덩이에 불가사리, 말미잘, 게, 소라게가 살아요."],
        ["아이와", "보호구역이라 생물은 눈으로만 봐요. 웅덩이 속 불가사리와 말미잘이 몇 마리인지 세어 보고, 멀리 바위 위에서 쉬는 물범도 찾아봐요."],
        ["동선", "주차장 앞 경사로는 닫혀 있어요. 해안 산책로로 약 500m 걸어 Seal Cove 계단으로 내려가요. 계단이라 온이는 안고 내려가는 게 편해요."] ] }
    ] },
    { type: "prep", label: "준비·주의", cards: [
      { n: "준비물", items: [
        ["피츠제럴드", "바위가 젖어 미끄러워요. 물에 젖어도 되는 운동화와 여벌 양말을 챙겨요."],
        ["옷", "해안은 바람이 세요. 겉옷과 모자를 챙겨요."] ] },
      { n: "주의", items: [
        ["조간대", "보호구역 규칙상 생물은 만지거나 바위에서 떼어 내지 않고 눈으로만 봐요. 돌·조개껍데기도 가져가지 않아요."],
        ["파도", "바닷가에서는 파도에 등을 돌리지 않아요."] ] } ], text: [],
      roads: { routes: [{ hw: ["CA-92", "CA-1"] }] },
      links: [["도로 상태 · CA-92·1", "https://roads.dot.ca.gov/roadscell.php?roadnumber=92+1"], ["보호구역 운영시간", "https://www.smcgov.org/parks/fitzgerald-marine-reserve-hours"], ["1/22 조수 예보", "https://greattides.com/california/half-moon-bay/?tide=2027-01-22"]] },
    { type: "cost", label: "예상 비용", text: ["구글 입장·주차 무료. 해안 주차비는 이용 주차장의 현장 요금표 기준. 가족 식비 별도."] },
    { type: "photos", label: "사진", items: [
      { src: "images/p-googleplex.webp", cap: "구글 본사 자전거", info: "https://ko.wikipedia.org/wiki/%EA%B5%AC%EA%B8%80%ED%94%8C%EB%A0%89%EC%8A%A4", url: "https://commons.wikimedia.org/wiki/File:Mountain_View_(CA,_USA),_Charleston_Road,_Google-Fahrr%C3%A4der_--_2022_--_2901.jpg" },
      { src: "images/d22-google.webp", cap: "구글 방문자센터", info: "https://visit.withgoogle.com/" },
      { src: "images/p-fitz.webp", cap: "피츠제럴드 해양보호구역", info: "https://en.wikipedia.org/wiki/Fitzgerald_Marine_Reserve", url: "https://commons.wikimedia.org/wiki/File:JV_Fitzgerald_Marine_Reserve_04_(11013086134).jpg" },
      { src: "images/d22-anemone.webp", cap: "피츠제럴드 · 조간대 말미잘", info: "https://en.wikipedia.org/wiki/Fitzgerald_Marine_Reserve" },
      { src: "images/v-hmbbeach.webp", cap: "하프문 베이 해변", info: "https://en.wikipedia.org/wiki/Half_Moon_Bay,_California", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/2022-06/VC_San-Mateo-County_Half-Moon-Bay_gty-595073410-RF_1280x640.jpg" },
      { src: "images/p-surfers.webp", cap: "하프문 베이 일몰", info: "https://en.wikipedia.org/wiki/Half_Moon_Bay,_California", url: "https://commons.wikimedia.org/wiki/File:Half_Moon_Bay_Beach_Sunset_in_January.jpg" },
      { src: "images/p-pillar.webp", cap: "필러 포인트 항구", info: "https://en.wikipedia.org/wiki/Pillar_Point_Harbor", url: "https://commons.wikimedia.org/wiki/File:Pillar_Point_Harbor.jpg" }
    ] }
  ],
  map: {
    bounds: { n: 37.58, s: 37.31, w: -122.58, e: -121.96 },
    terrain: [ { name: "", poly: TRIP.geo.sea, tone: "sea" }, { name: "", poly: TRIP.geo.bay, tone: "sea" },
      { name: "", poly: [[37.53,-122.42],[37.47,-122.36],[37.40,-122.27],[37.35,-122.20],[37.34,-122.26],[37.40,-122.33],[37.46,-122.40],[37.50,-122.45]], tone: "mtn" } ],
    labels: [["태평양", 37.40, -122.48], ["샌프란시스코만", 37.50, -122.15]],
    side: { fitzgerald: "e", surfers: "e", pillarpoint: "w", google: "e", paloalto: "n", losaltos: "w", losaltosdt: "w" }
  }
};
