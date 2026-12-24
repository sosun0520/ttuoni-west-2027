/* DAY 03 · 1/12 · 벌링게임 → 펠턴 레드우드 → 베이커즈필드 · A 기차 없이 점심(기본) / B 기차 */
TRIP.days.d12 = {
  id: "d12", no: 3, date: "2027-01-12", dow: "화요일", city: "펠턴", title: "벌링게임 → 펠턴 레드우드 → 베이커즈필드",
  cover: { src: "images/v-redwoods.webp", alt: "하늘로 뻗은 레드우드 숲", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/VCW_D_SantaCruz_T1_Richard_Masoner_2825601824_b9f85c944b_o_1280x642_0.jpg", info: "https://en.wikipedia.org/wiki/Henry_Cowell_Redwoods_State_Park" },
  rows: [
    { t: "08:30", title: "기상·조식", desc: "짐 정리와 체크아웃" },
    { t: "09:00", q: "목표", place: "burlingame", act: "출발", desc: "펠턴까지 교통 여유를 두고 출발" },
    { t: "10:50–11:30", place: "henrycowell", desc: "The Giant와 Fremont Tree 두 거목 필수 관람 · 방문자센터에 주니어 레인저 책자 내고 배지 받기", mission: "henry" },
    { t: "11:30", title: "점심 또는 기차", desc: "기본은 기차 없이 점심 · 아이들 컨디션이 좋고 빈자리가 있으면 기차" }
  ],
  choice: {
    key: "train", title: "일정 · 기차 탑승 여부",
    prompt: "11:30에 아이들 컨디션과 빈자리를 보고 골라요. 점심·휴식·도착 시간이 달라져요.",
    options: [
      { id: "A", label: "기차 없이", name: "기차 없이 점심", sub: "일찍 출발", when: "기본 일정", color: "#e07a3f",
        rows: [
          { t: "11:45–12:30", place: "felton", title: "펠턴 점심", desc: "Rocky’s Café" },
          { t: "12:30", place: "felton", act: "출발", desc: "로스바뇨스 방향" },
          { t: "14:30 또는 16:10", title: "휴식 · 로스바뇨스 또는 케틀먼 시티", desc: "둘 중 한 곳에서 화장실·간식 · 로스바뇨스는 펠턴에서 약 2시간, 케틀먼 시티는 약 3시간 40분 · 쉬지 않으면 베이커즈필드까지 약 4시간 55분" },
          { t: "18:00–18:30", q: "예상", place: "bakersfield", title: "베이커즈필드 도착", desc: "숙소 체크인", stay: "bk" },
          { t: "18:45–20:00", title: "저녁 식사", desc: "베이커즈필드" }
        ],
        legs: [
          { from: "burlingame", to: "henrycowell", mode: "운전", time: "약 1시간 50분", basis: "09:00 → 10:50 · 여유 포함" },
          { from: "henrycowell", to: "felton", mode: "운전", time: "약 10분", basis: "11:30 → 11:45" },
          { from: "felton", to: "bakersfield", mode: "운전", time: "약 4시간 55분", basis: "12:30 → 18:00–18:30 · 휴식 포함 · 로스바뇨스나 케틀먼 시티에서 한 번 쉬기" }
        ],
        facts: [["점심", "11:45 펠턴"], ["베이커즈필드 도착", "18:00–18:30 예상"], ["저녁", "18:45 베이커즈필드"]],
        dir: "https://www.google.com/maps/dir/?api=1&origin=Burlingame%2C%20CA&waypoints=Henry%20Cowell%20Redwoods%20State%20Park%2C%20Felton%2C%20CA%7CFelton%2C%20CA%7CLos%20Banos%2C%20CA%7CKettleman%20City%2C%20CA&destination=Bakersfield%2C%20CA&travelmode=driving",
        path: [[37.5779,-122.3481],[37.45,-122.26],[37.33,-122.05],[37.24,-121.98],[37.10,-122.00],[37.04,-122.0631],[37.0518,-122.0731],[36.98,-122.03],[36.97,-121.95],[36.92,-121.77],[36.99,-121.57],[37.07,-121.21],[37.0583,-120.8499],[36.93,-120.70],[36.50,-120.42],[36.14,-120.18],[35.62,-119.70],[35.40,-119.47],[35.3733,-119.0187]] },
      { id: "B", label: "기차 타기", name: "레드우드 기차 타기", sub: "역에서 표 구매", when: "빈자리가 있고 아이들이 괜찮을 때", color: "#2f6db5",
        rows: [
          { t: "12:00–13:15", place: "roaringcamp", title: "레드우드 기차", desc: "평일에는 12시 기차가 안 다닐 수도 있어요. 날짜가 가까워지면 운행 달력을 확인해요 · 당일 빈자리 확인 후 역에서 표 구매", booking: "train", link: ["운행 달력", "https://fareharbor.com/embeds/book/roaringcamp/items/85798/?date=2027-01-12"] },
          { t: "13:25–14:00", place: "felton", title: "펠턴 점심", desc: "Rocky’s Café" },
          { t: "14:00", place: "felton", act: "출발", desc: "로스바뇨스 방향" },
          { t: "16:00 또는 17:40", title: "휴식 · 로스바뇨스 또는 케틀먼 시티", desc: "둘 중 한 곳에서 화장실·간식 · 로스바뇨스는 펠턴에서 약 2시간, 케틀먼 시티는 약 3시간 40분 · 쉬지 않으면 베이커즈필드까지 약 4시간 55분" },
          { t: "19:30–20:00", q: "예상", place: "bakersfield", title: "베이커즈필드 도착", desc: "숙소 체크인", stay: "bk" }
        ],
        legs: [
          { from: "burlingame", to: "henrycowell", mode: "운전", time: "약 1시간 50분", basis: "09:00 → 10:50 · 여유 포함" },
          { from: "henrycowell", to: "roaringcamp", mode: "도보", time: "가까움", basis: "11:30 결정 → 12:00 탑승" },
          { from: "roaringcamp", to: "felton", mode: "운전", time: "약 10분", basis: "13:15 → 13:25" },
          { from: "felton", to: "bakersfield", mode: "운전", time: "약 4시간 55분", basis: "14:00 → 19:30–20:00 · 휴식 포함 · 로스바뇨스나 케틀먼 시티에서 한 번 쉬기" }
        ],
        facts: [["점심", "13:25 펠턴"], ["베이커즈필드 도착", "19:30–20:00 예상"]],
        dir: "https://www.google.com/maps/dir/?api=1&origin=Burlingame%2C%20CA&waypoints=Henry%20Cowell%20Redwoods%20State%20Park%2C%20Felton%2C%20CA%7CRoaring%20Camp%20Railroads%7CFelton%2C%20CA%7CLos%20Banos%2C%20CA%7CKettleman%20City%2C%20CA&destination=Bakersfield%2C%20CA&travelmode=driving",
        path: [[37.5779,-122.3481],[37.45,-122.26],[37.33,-122.05],[37.24,-121.98],[37.10,-122.00],[37.04,-122.0631],[37.041,-122.056],[37.0518,-122.0731],[36.98,-122.03],[36.97,-121.95],[36.92,-121.77],[36.99,-121.57],[37.07,-121.21],[37.0583,-120.8499],[36.93,-120.70],[36.50,-120.42],[36.14,-120.18],[35.62,-119.70],[35.40,-119.47],[35.3733,-119.0187]] }
    ]
  },
  sections: [
    { type: "parking", label: "주차", lots: [{ g: "헨리 코웰 레드우드 주립공원", k: "가까운 곳", n: "헨리 코웰 공원 주차장", fee: "$10 (공원 하루 이용료)", d: "기차를 타도 차는 여기 그대로 두고, 바로 옆 로어링 캠프역까지 걸어가요 (약 0.7km, 10–15분)", q: "Henry Cowell Redwoods State Park Main Parking, 101 N Big Trees Park Rd, Felton, CA" }, { g: "헨리 코웰 레드우드 주립공원", n: "근처 무료 주차 없음", d: "공원 안 주차장은 모두 하루 이용료를 내요", nolink: true }], text: ["베이커즈필드는 숙소 주차."] },
    { type: "meals", label: "식사", groups: [
      { tag: "점심", detail: "펠턴", items: [
        { name: "Rocky’s Café", photo: "images/food-rockys.webp", alt: "Rocky’s Café 실내", rating: "4.5", ratingSrc: "Restaurantji",
          meta: "펠턴 · 6560 Highway 9 · 미국식 다이너 · 화요일 08:00–14:30", desc: ["프렌치토스트, 블루베리 팬케이크, 달걀·해시브라운, 버거"],
          menu: "https://www.restaurantji.com/ca/felton/rockys-cafe-/", map: "https://www.google.com/maps/dir/?api=1&origin=Roaring+Camp+Railroads+Felton+CA&destination=Rocky%27s+Cafe+6560+Highway+9+Felton+CA&travelmode=driving" }
      ], alt: [
        { name: "Sushi San", photo: "images/food-sushisan.webp", alt: "Sushi San 매장", rating: "4.6", ratingSrc: "Restaurantji",
          meta: "펠턴 · 6231 Graham Hill Rd · 일식", desc: ["흰밥 단품, 닭고기 우동, 소고기 우동, 튀김 우동, 나베야키 우동"],
          menu: "https://www.sushisanfelton.com/menu-1", map: "https://www.google.com/maps/dir/?api=1&destination=Sushi%20San%20Felton" }
      ] },
      { tag: "저녁", opt: "A", detail: "베이커즈필드", items: [
        { name: "Wool Growers", rating: "4.6", ratingSrc: "구글",
          meta: "베이커즈필드 · 620 E 19th St · 바스크 요리 · 화–토 저녁 17:00–20:00, 일·월 휴무 · 예약 (661) 327-9584", desc: ["수프·샐러드·빵·콩·스파게티 등이 큰 접시로 함께 나오고 주요리를 하나씩 골라요", "옥스테일 수프, 마늘 프라이드치킨, 양갈비, 스테이크"],
          menu: "https://woolgrowers.net", map: "https://www.google.com/maps/dir/?api=1&destination=Wool%20Growers%20Restaurant%20620%20E%2019th%20St%20Bakersfield%20CA" }
      ], alt: [
        { name: "Moo Creamery", rating: "4.2", ratingSrc: "트립어드바이저",
          meta: "베이커즈필드 · 4885 Truxtun Ave · 미국식 · 화요일 07:00–22:00 · 아기 의자 있음", desc: ["수제 버거, 맥앤치즈, 직접 만든 아이스크림"],
          menu: "https://www.tripadvisor.com/Restaurant_Review-g32060-d1764327", map: "https://www.google.com/maps/dir/?api=1&destination=Moo%20Creamery%204885%20Truxtun%20Ave%20Bakersfield%20CA" },
        { name: "Kalbi King Korean BBQ & Sushi", rating: "4.6", ratingSrc: "오픈테이블",
          meta: "베이커즈필드 · 7800 McNair Ln · 한식 고기구이·초밥 · 화요일 저녁 16:00–21:30", desc: ["직접 손질한 고기를 굽는 한식 바비큐, 2인 세트"],
          menu: "https://www.opentable.com/r/kalbi-king-korean-bbq-and-sushi-bakersfield", map: "https://www.google.com/maps/dir/?api=1&destination=Kalbi%20King%20Korean%20BBQ%207800%20McNair%20Ln%20Bakersfield%20CA" }
      ] }
    ] },
    { type: "map", label: "지도",
      images: [{ opt: "B", title: "펠턴 확대", src: "images/d12-map-felton.webp", alt: "펠턴 안의 산책로·로어링 캠프·식당 위치", cap: "② 헨리 코웰 산책 → ③ 로어링 캠프 기차 → ④ 펠턴 점심" }, { opt: "A", title: "펠턴 확대", src: "images/d12-map-felton-b.webp", alt: "펠턴 안의 산책로·식당 위치", cap: "② 헨리 코웰 산책 → ③ 펠턴 점심" }],
      original: { src: "images/d12-map-original.webp", alt: "벌링게임 → 펠턴 → 로스바뇨스 → 베이커즈필드 운전 동선" } },
    { type: "guide", label: "관람 안내", cards: [
      { n: "헨리 코웰 레드우드", items: [
        ["볼거리", "코스트 레드우드는 세계에서 가장 키가 큰 나무예요. The Giant는 높이가 약 82m, 둘레가 5m가 넘어요."],
        ["아이와", "Fremont Tree는 밑동 속이 비어 있어서 안을 들여다볼 수 있어요. 나무를 안아 보며 몇 명이 손을 잡아야 하는지 세어 봐요."],
        ["동선", "레드우드 그로브 순환로는 약 1.3km 평평한 흙길이라 천천히 한 바퀴 돌아요."] ] }
    ] },
    { type: "prep", label: "준비·주의", cards: [
      { n: "준비물", items: [
        ["옷", "레드우드 숲은 그늘지고 축축해서 쌀쌀해요. 겉옷과 운동화를 챙겨요."],
        ["배지", "주니어 레인저 책자를 꼭 챙겨요."],
        ["차 안", "5시간 넘게 달리는 날이라 간식, 물, 아이들 놀거리를 손닿는 곳에 둬요."] ] },
      { n: "주의", items: [
        ["도로", "출발 전 산타크루즈 산길(CA-17)과 I-5 도로 상태를 확인해요."],
        ["멀미", "CA-17 산길은 굽이가 많아요. 멀미약은 출발 30분 전에 먹여요."] ] } ], text: [],
      roads: { routes: [{ hw: ["CA-17", "CA-9", "CA-1", "CA-152", "I-5", "CA-58"] }] },
      links: [["도로 상태 · CA-17·9·1·152·I-5·58", "https://roads.dot.ca.gov/roadscell.php?roadnumber=17+9+1+152+5+58"]] },
    { type: "photos", label: "사진", items: [
      { src: "images/v-redwoods.webp", cap: "헨리 코웰 레드우드 숲", info: "https://en.wikipedia.org/wiki/Henry_Cowell_Redwoods_State_Park", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/VCW_D_SantaCruz_T1_Richard_Masoner_2825601824_b9f85c944b_o_1280x642_0.jpg" },
      { src: "images/p-hcgrove.webp", cap: "헨리 코웰 · The Giant", info: "https://en.wikipedia.org/wiki/Henry_Cowell_Redwoods_State_Park", url: "https://commons.wikimedia.org/wiki/File:%22The_Giant%22_at_Henry_Cowell_Redwoods_State_Park,_CA_-_June_2022.jpg" },
      { src: "images/p-sanlorenzo.webp", cap: "샌로렌조강", info: "https://en.wikipedia.org/wiki/San_Lorenzo_River", url: "https://commons.wikimedia.org/wiki/File:People_on_bank_in_San_Lorenzo_River.jpg" },
      { src: "images/d12-fremont.webp", cap: "Fremont Tree", info: "https://www.parks.ca.gov/?page_id=546" },
      { src: "images/v-roaring.webp", opt: "B", cap: "로어링 캠프 증기기관차", info: "https://www.roaringcamp.com/", url: "https://roaringcamp.com/wp-content/uploads/2019/05/post_event_three.jpg" },
      { src: "images/p-feltonbridge.webp", cap: "펠턴 지붕 덮인 다리", info: "https://en.wikipedia.org/wiki/Felton_Covered_Bridge", url: "https://commons.wikimedia.org/wiki/File:Felton,_California_covered_bridge.jpg" }
    ] }
  ],
  map: {
    side: { henrycowell: "s", bakersfield: "n", losbanos: "n", burlingame: "e" },
    bounds: { n: 37.72, s: 35.15, w: -122.75, e: -118.75 },
    terrain: [ { name: "", poly: TRIP.geo.sea, tone: "sea" }, { name: "", poly: TRIP.geo.bay, tone: "sea" } ],
    labels: [["태평양", 36.30, -122.20], ["샌와킨 밸리", 36.45, -119.75]]
  }
};
