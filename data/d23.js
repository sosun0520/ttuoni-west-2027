/* DAY 14 · 1/23 · 과학 아카데미 → 드영 전망대 → 케이블카 박물관 → 케이블카 → 재팬타운 */
TRIP.days.d23 = {
  id: "d23", no: 14, date: "2027-01-23", dow: "토요일", city: "샌프란시스코", title: "과학 아카데미 → 드영 전망대 → 케이블카 박물관 → 케이블카 → 재팬타운",
  passes: [TRIP.c3pass],
  cover: { src: "images/v-cablecar.webp", alt: "언덕길을 오르는 케이블카", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/2026-04/VC_San-Francisco_gty-2201055943-RF_1280x640.jpg", info: "https://ko.wikipedia.org/wiki/%EC%83%8C%ED%94%84%EB%9E%80%EC%8B%9C%EC%8A%A4%EC%BD%94_%EC%BC%80%EC%9D%B4%EB%B8%94%EC%B9%B4" },
  rows: [
    { t: "07:45", title: "기상·조식", desc: "체크아웃 · 짐 보관 준비" },
    { t: "08:30", place: "paloalto", title: "팔로알토권 출발", desc: "골든게이트 파크 이동 · 주차 후 입장" },
    { t: "09:30", q: "목표", place: "academy", title: "캘리포니아 과학 아카데미 입장", desc: "로비 QR로 서빈·아빠의 Timescapes 당일 좌석 예약", booking: "academy" },
    { t: "09:40–10:15", title: "생물·자연사 전시", desc: "안내데스크에서 Junior Scientist Adventure·수료증 문의", mission: "academy" },
    { t: "10:30–11:00", title: "따로 관람 후 합류", split: [
      { who: "서빈·아빠", t: "10:30 목표", title: "Timescapes 플라네타리움", desc: "좌석 확보 후 입장" },
      { who: "엄마·온이", t: "10:30–11:00", title: "Curiosity Grove", desc: "어린이 놀이 공간 · 관람 후 합류" }
    ] },
    { t: "11:15–12:15", title: "열대우림", desc: "나비·열대 생물·아마존 수조" },
    { t: "12:15–13:05", title: "점심", desc: "Academy Café" },
    { t: "13:30", q: "목표", title: "산호초 다이버 쇼", desc: "그날 시간표 확인" },
    { t: "13:45–14:30", title: "지하 수족관", desc: "산호초·해양생물 관찰" },
    { t: "14:30–14:45", title: "Shake House", desc: "지진 체험 · 아이별 참여 조건은 현장 확인" },
    { t: "14:45–15:00", title: "아프리카 홀", desc: "펭귄 수조로 이동해 자리 확보" },
    { t: "15:00", q: "목표", title: "아프리카 펭귄 먹이 주기", desc: "그날 시간표 확인" },
    { t: "15:15–15:35", title: "Living Roof", desc: "엘리베이터로 올라가 식물로 덮인 지붕과 둥근 언덕 관찰" },
    { t: "15:35–15:55", q: "선택", title: "드영 미술관 하몬 전망대", desc: "시간이 남을 때만 들러요 · 늦어지면 바로 출차 · Music Concourse 건너 맞은편까지 도보 약 5분 · 9층 무료 전망대에서 샌프란시스코와 골든게이트 파크를 360도로 봐요 · 미술관 전시는 보지 않아요", booking: "deyoung" },
    { t: "15:55", q: "목표", title: "주차장 출발", desc: "전망대를 건너뛰면 Living Roof 뒤 바로 · Music Concourse Garage에서 출차 → Japan Center Garage 주차 → 택시로 박물관 이동 · 택시에도 어린이 카시트 규정이 적용될 수 있어요. 온이 카시트와 서빈 부스터를 어떻게 할지 타기 전에 기사에게 물어봐요 · 케이블카 박물관이 있는 놉힐은 언덕이 가파르고 주차할 곳이 거의 없어요. 그래서 차는 저녁 먹을 재팬타운에 먼저 세워 두고 택시로 가요. 박물관을 본 뒤 케이블카를 타고 Van Ness 종점에서 내리면 재팬타운이 가까워서 차를 가지러 다시 갈 필요가 없어요 · 재팬타운까지 운전 15–25분, 주차·택시 호출 5–10분, 택시 10–20분 · 카시트 가능한 택시로" },
    { t: "16:30–16:55", q: "목표", place: "cablecarmus", title: "케이블카 박물관", desc: "17:00 폐관 · 실제 케이블 구동 장치 관찰 · 16:40을 넘기면 박물관은 건너뛰고 승차장으로", booking: "cablecar" },
    { t: "17:05–17:35", q: "목표", place: "vanness", title: "California Street 케이블카", desc: "California & Powell 승차 → 서쪽 Van Ness 종점 하차" },
    { t: "17:50–18:20", place: "japantown", title: "재팬타운", desc: "기노쿠니야 서점 · 어린이 책·문구·상점 구경" },
    { t: "18:20–19:20", title: "저녁 · 재팬타운", desc: "Marufuku Ramen 또는 Yakitori Edomasa 중 당일 선택 · 둘 다 Japan Center 같은 건물 · 토요일 저녁이라 대기가 길면 다른 곳으로" },
    { t: "20:05 전후", q: "예상", place: "burlingame", title: "벌링게임 숙소 도착", desc: "저녁 후 주차장에서 렌터카 회수", stay: "bur" }
  ],
  sections: [
    { type: "parking", label: "주차", lots: [{ g: "과학 아카데미 · 드영", k: "가까운 곳", n: "Music Concourse Garage", fee: "$35 (토요일 6시간 넘게 세우면 하루 최대 요금)", d: "과학 아카데미와 드영 미술관 사이 지하 · 09:20–15:55", q: "Music Concourse Garage, Golden Gate Park, San Francisco, CA" }, { g: "과학 아카데미 · 드영", n: "골든게이트 공원 안 길가 주차", fee: "1시간에 $1 (월–토 09:00–15:00) · 15시 이후와 일요일은 무료", d: "자리가 나면 차고보다 훨씬 싸요. 토요일이라 15시까지는 요금을 내요", q: "Music Concourse Dr, Golden Gate Park, San Francisco, CA" }, { g: "재팬타운", k: "가까운 곳", n: "Japan Center Garage", fee: "1시간에 $3–5 · 하루 최대 $30", d: "낮 12–6시는 1시간 $5, 그 외 $3 · 저녁 먹고 같은 곳에서 차를 찾아요", q: "Japan Center Garage, 1610 Geary Blvd, San Francisco, CA" }, { g: "재팬타운", n: "근처 무료 주차 없음", d: "주변 거리는 미터 칸이에요", nolink: true }] },
    { type: "meals", label: "식사", groups: [
      { tag: "점심", detail: "12:15–13:05 · 과학 아카데미", items: [
        { name: "Academy Café", photo: "images/food-academycafe.webp", alt: "Academy Café 실내", meta: "과학 아카데미 안 · 점심 11:00–16:00", desc: ["피자·버거, 채식 메뉴, 바로 사 가는 간편식"], menu: "https://www.calacademy.org/dining", map: "https://www.google.com/maps/dir/?api=1&destination=California+Academy+of+Sciences" }
      ] },
      { tag: "저녁", detail: "18:20–19:20 · 재팬타운", alt: [
        { name: "Marufuku Ramen", how: "매장 식사", order: "https://order.online/store/marufuku-ramen-san-francisco-680665/?hideModal=true&pickup=true", photo: "images/food-marufuku.webp", alt: "Marufuku 돈코츠 라멘", rating: "4.5", ratingSrc: "구글",
          meta: "재팬타운 · 1581 Webster St #235 · 일본 라멘 · 토요일 10:45–21:30", desc: ["진한 하카타식 돈코츠 라멘과 하얀 닭육수 라멘", "주말 저녁엔 줄이 길 수 있어요."],
          rec: "하카타 돈코츠 라멘 $18, 닭육수 라멘 $18", kidsMenu: "키즈 라멘 $10",
          menu: "https://www.toasttab.com/local/marufuku-ramen-sf-1581-webster-st-suite-235/r-9314b4e7-913d-4ca7-a59d-58c9e59035de", map: "https://www.google.com/maps/dir/?api=1&destination=Marufuku+Ramen+1581+Webster+St+San+Francisco" },
        { name: "Yakitori Edomasa", how: "매장 식사", order: "https://order.toasttab.com/online/edomasa-san-francisco-1581-webster-street-suite-270", photo: "images/food-edomasa.webp", alt: "Yakitori Edomasa 매장 간판",
          meta: "재팬타운 · 1581 Webster St #270 · 야키토리 · 1924년 도쿄에서 시작한 가게의 미국 지점", desc: ["야키토리 벤토 $20, 가라아게 벤토 $18", "옐프로 대기 등록·예약"], kidsRec: "미니 가라아게동 $8, 소보로 라이스 $7",
          rec: "닭꼬치, 닭고기 완자, 솥밥, 닭육수 수프",
          menu: "https://www.edomasa-us.com/", map: "https://www.google.com/maps/dir/?api=1&destination=Yakitori+Edomasa+1581+Webster+St+San+Francisco" }
      ], altLabel: "당일 선택 · 둘 중 하나 · 대기 시간과 아이들 컨디션 보고" }
    ] },
    { type: "map", label: "지도",
      original_images: [{ src: "images/d23-map-original.webp", alt: "자가용·택시·도보·케이블카로 구분한 샌프란시스코 지도", legend: [["렌터카", "#2f6db5"], ["택시", "#c08a2d"], ["도보", "#16a36e"], ["케이블카", "#8a3fa0"]] }],
      links: [["아카데미 → 드영 미술관 도보", "https://www.google.com/maps/dir/?api=1&origin=California+Academy+of+Sciences&destination=de+Young+Museum&travelmode=walking"], ["주차장 → 박물관 길찾기", "https://www.google.com/maps/dir/?api=1&origin=Japan+Center+Garage+San+Francisco&destination=San+Francisco+Cable+Car+Museum"]] },
    { type: "guide", label: "관람 안내", cards: [
      { n: "캘리포니아 과학 아카데미", ko: ["캘리포니아 과학 아카데미", "https://ko.wikipedia.org/wiki/%EC%BA%98%EB%A6%AC%ED%8F%AC%EB%8B%88%EC%95%84_%EA%B3%BC%ED%95%99_%EC%95%84%EC%B9%B4%EB%8D%B0%EB%AF%B8"], items: [
        ["아이와", "Timescapes는 만 4세부터 볼 수 있어요. 그동안 온이는 엄마와 Curiosity Grove에서 놀아요."],
        ["순서", "Junior Scientist Adventure 시간이 열대우림과 겹치면 열대우림을 먼저 봐요."],
        ["동선", "열대우림은 나선형으로 꼭대기까지 올라간 뒤 엘리베이터로 지하 수족관 터널로 내려와요."],
        ["볼거리", "리빙 루프에서는 풀과 꽃으로 덮인 둥근 지붕 언덕을 봐요."] ] },
      { n: "드영 미술관 하몬 전망대", items: [
        ["볼거리", "9층 유리창으로 골든게이트 파크와 시내, 멀리 태평양까지 한 바퀴 돌아보며 봐요."] ] },
      { n: "케이블카 박물관", ko: ["샌프란시스코 케이블카", "https://ko.wikipedia.org/wiki/%EC%83%8C%ED%94%84%EB%9E%80%EC%8B%9C%EC%8A%A4%EC%BD%94_%EC%BC%80%EC%9D%B4%EB%B8%94%EC%B9%B4"], items: [
        ["볼거리", "케이블을 감는 커다란 바퀴들이 실제로 돌아가는 모습과, 지하에서 케이블이 들어오는 곳"],
        ["다음 이동", "California & Powell까지 걸어서 8–12분 → Van Ness 방향 케이블카 8–12분 → 재팬타운까지 걸어서 18–25분"] ] }
    ] },
    { type: "prep", label: "준비·주의", cards: [
      { n: "준비물", items: [
        ["케이블카", "요금은 MuniMobile 앱이나 현금으로 내요."],
        ["옷", "샌프란시스코는 바람이 세고 저녁엔 추워요. 겉옷을 챙겨요."] ] },
      { n: "주의", items: [
        ["짐 보관", "체크아웃 전에 캐리어 4개를 어디에 맡길지 정해요. 아카데미 로비에 관람 중 쓰는 짐 보관함($20, 카드 결제)이 있지만 큰 캐리어가 들어가는지는 아직 몰라요. 오후까지 맡기려면 숙소나 재팬타운 근처 짐 보관을 먼저 알아봐요."],
        ["귀중품", "여권과 귀중품은 몸에 지니고, 차 안에 짐이 보이지 않게 해요."] ] } ], text: [],
      links: [["과학 아카데미 입장·운영시간", "https://www.calacademy.org/hours-admission"], ["1/23 아카데미 공식 달력", "https://calendar.calacademy.org/day/2027-01-23"], ["드영 미술관 운영시간", "https://www.famsf.org/visit/tickets-hours-2"], ["C3 CityPASS", "https://www.citypass.com/san-francisco-c3"], ["케이블카 박물관", "https://www.cablecarmuseum.org/info.html"], ["California Street 운행 안내", "https://www.sfmta.com/getting-around/muni/cable-cars"], ["2027년 케이블카 요금", "https://www.sfmta.com/notices/muni-fare-changes-effective-jan-4-2027"], ["아카데미 보관함", "https://docent.calacademy.org/reopening"]] },
    { type: "cost", label: "예상 비용", text: ["과학 아카데미는 엄마·아빠·서빈 C3 CityPASS(패스 화면 참고), 온이 개별권 $39. 드영 전망대·케이블카 박물관 무료. 2027년 1월 4일 개정 요금 기준 케이블카 편도 $12 × 3명 = $36, 온이는 무료. 오전 주차 약 $35, 오후 주차 약 $14–17 예상. 택시·식비·선택 짐 보관료 별도."] },
    { type: "photos", label: "사진", items: [
      { src: "images/d23-timescapes.webp", cap: "Timescapes · 매머드 가족", info: "https://www.calacademy.org/press/releases/california-academy-of-sciences-brings-california%E2%80%99s-biodiversity-to-life-throughout" },
      { src: "images/v-acjelly.webp", cap: "스타인하트 수족관 해파리", info: "https://www.calacademy.org/exhibits/steinhart-aquarium", url: "http://www.calacademy.org/sites/default/files/assets/images/KW_IMAGES_DO_NOT_USE/sa_hero_slideshow_lg_2-2.jpg" },
      { src: "images/p-rainforest.webp", cap: "오셔 열대우림", info: "https://www.calacademy.org/exhibits/osher-rainforest", url: "https://commons.wikimedia.org/wiki/File:California_Academy_of_Sciences_Indoor_Rainforest.jpg" },
      { src: "images/v-penguin.webp", cap: "아프리카펭귄", info: "https://www.calacademy.org/exhibits/african-penguins", url: "https://www.calacademy.org/sites/default/files/assets/images/exhibits/aq_1637x1637_girl-with-pigtails-with-diving-penguin_dsc00349_241011.jpg" },
      { src: "images/p-livingroof.webp", cap: "리빙 루프", info: "https://www.calacademy.org/exhibits/living-roof", url: "https://commons.wikimedia.org/wiki/File:Living_Roof_-_California_Academy_of_Sciences.jpg" },
      { src: "images/v-deyoung.webp", cap: "드영 미술관", info: "https://en.wikipedia.org/wiki/De_Young_Museum", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/2026-04/VC_San-Francisco_De-Young_SUPPLIED_1280x640.jpg" },
      { src: "images/p-ccmuseum.webp", cap: "케이블카 박물관", info: "https://en.wikipedia.org/wiki/San_Francisco_Cable_Car_Museum", url: "https://commons.wikimedia.org/wiki/File:Cable_Car_Power_House_MC.jpg" },
      { src: "images/v-cablecar.webp", cap: "케이블카", info: "https://ko.wikipedia.org/wiki/%EC%83%8C%ED%94%84%EB%9E%80%EC%8B%9C%EC%8A%A4%EC%BD%94_%EC%BC%80%EC%9D%B4%EB%B8%94%EC%B9%B4", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/2026-04/VC_San-Francisco_gty-2201055943-RF_1280x640.jpg" },
      { src: "images/v-japantown.webp", cap: "재팬타운 평화탑", info: "https://en.wikipedia.org/wiki/Japantown,_San_Francisco", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/2024-01/VC_SEO_San-Francisco-Japantown_Hero_Northern-California-Cherry-Blossom-Festival_SUPPLIED_1280x640.jpg" }
    ] }
  ],
  legs: [
    { from: "paloalto", to: "academy", mode: "운전", time: "약 50분", basis: "08:30 → 09:20 · Music Concourse Garage" },
    { from: "academy", to: "cablecarmus", mode: "운전·택시", time: "약 35분", basis: "15:55 → Japan Center Garage 주차 → 택시 → 16:30" },
    { from: "cablecarmus", to: "vanness", mode: "케이블카", time: "약 30분", basis: "California & Powell 승차 17:05 → 17:35" },
    { from: "vanness", to: "japantown", mode: "도보", time: "약 10–15분", basis: "→ 17:50" },
    { from: "japantown", to: "burlingame", mode: "운전", time: "약 30–40분", basis: "19:20 출차 → 20:05 전후" }
  ],
  path: [[37.4419,-122.1430],[37.50,-122.25],[37.56,-122.32],[37.63,-122.42],[37.70,-122.47],[37.735,-122.475],[37.7699,-122.4661],[37.778,-122.445],[37.7853,-122.4294],[37.7946,-122.4115],[37.7903,-122.4224],[37.7853,-122.4294],[37.76,-122.41],[37.70,-122.40],[37.63,-122.40],[37.5779,-122.3481]],
  map: {
    bounds: { n: 37.835, s: 37.415, w: -122.56, e: -122.10 },
    labels: [["샌프란시스코만", 37.60, -122.22]],
    side: { paloalto: "n", academy: "w", cablecarmus: "e", vanness: "n", japantown: "s", burlingame: "e" }
  }
};
