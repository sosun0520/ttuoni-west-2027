/* DAY 06 · 1/15 · 라스베이거스 → 애시 메도스 → 데스밸리 */
TRIP.days.d15 = {
  id: "d15", no: 6, date: "2027-01-15", dow: "금요일", city: "데스밸리", title: "라스베이거스 → 애시 메도스 → 데스밸리",
  cover: { src: "images/v-zabriskie.webp", alt: "해 뜨는 자브리스키 포인트", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/cn_blog_influencercontent_haleyplotkin_supplied_dl1a0782.jpg", info: "https://en.wikipedia.org/wiki/Zabriskie_Point" },
  rows: [
    { t: "08:30", title: "기상·조식", desc: "체크아웃 준비" },
    { t: "09:30", place: "bellagio", title: "라스베이거스 출발", desc: "벨라지오 숙소 주차장에서 출발" },
    { t: "10:45–11:30", place: "pahrump", title: "파럼프 점심·주유", desc: "데스밸리 들어가기 전 마지막 큰 마을이에요. 데스밸리 안은 기름값이 훨씬 비싸고 식당이 거의 없어서, 여기서 기름을 가득 채우고 점심을 포장해요. 간식과 물도 넉넉히 사요." },
    { t: "12:10–13:20", place: "ashmeadows", desc: "산책로에서 퍼피시 관찰 · 당일 배지 수령 확인 필요 · 활동지는 1/16에 한 번에 제출", mission: "ash" },
    { t: "14:40–15:10", place: "dantes", desc: "도로 개방 시 방문 · 늦어지면 생략", fixed: true },
    { t: "15:50–16:50", place: "zabriskie", desc: "일몰 16:55 · 해가 낮아질수록 주름진 언덕이 금빛·주황빛으로 변해요." },
    { t: "17:10", place: "furnace", title: "체크인", desc: "퍼니스 크릭 · 자브리스키에서 약 10분" },
    { t: "18:00", title: "숙소에서 저녁" },
    { t: "저녁 이후", title: "숙소 휴식", desc: "퍼니스 크릭에서 쉬고 다음 날 모래언덕에서 일몰과 별을 봐요." }
  ],
  legs: [
    { from: "bellagio", to: "pahrump", mode: "운전", time: "약 1시간 15분", basis: "09:30 → 10:45" },
    { from: "pahrump", to: "ashmeadows", mode: "운전", time: "약 1시간 10분" },
    { from: "ashmeadows", to: "dantes", mode: "운전", time: "약 1시간 20분", basis: "13:20 → 14:40 · 도로 개방 시" },
    { from: "dantes", to: "zabriskie", mode: "운전", time: "약 51분" },
    { from: "zabriskie", to: "furnace", mode: "운전", time: "약 10분" }
  ],
  dir: "https://www.google.com/maps/dir/?api=1&origin=Bellagio+Las+Vegas&destination=Furnace+Creek+CA&waypoints=Pahrump+NV%7CAsh+Meadows+National+Wildlife+Refuge%7CDantes+View+CA%7CZabriskie+Point&travelmode=driving",
  path: [[36.1126,-115.1767],[36.06,-115.30],[36.08,-115.55],[36.15,-115.80],[36.2083,-115.9839],[36.30,-116.12],[36.4240,-116.3220],[36.30,-116.41],[36.33,-116.55],[36.37,-116.66],[36.30,-116.70],[36.2203,-116.7258],[36.30,-116.70],[36.37,-116.66],[36.4204,-116.8102],[36.457,-116.866]],
  sections: [
    { type: "parking", label: "주차", lots: [{ g: "애시 메도스", k: "가까운 곳 · 무료", n: "애시 메도스 방문자센터 주차장", fee: "무료", d: "산책로가 주차장 앞에서 바로 시작해요", q: "Ash Meadows National Wildlife Refuge Visitor Center, Amargosa Valley, NV" }, { g: "데스밸리", k: "가까운 곳", n: "단테스 뷰 주차장", fee: "데스밸리 입장료 $30 (차 1대, 7일)", d: "이 입장료 한 번으로 데스밸리 안 주차장은 모두 이용해요", q: "Dantes View, Death Valley, CA" }, { g: "데스밸리", k: "가까운 곳", n: "자브리스키 포인트 주차장", fee: "입장료에 포함", q: "Zabriskie Point Parking, Death Valley, CA" }, { g: "데스밸리", n: "근처 무료 주차 없음", d: "공원 안은 입장료 하나로 따로 주차비가 없어요", nolink: true }] },
    { type: "meals", label: "식사", groups: [
      { tag: "점심", detail: "10:45 · 파럼프 포장", items: [
        { name: "O Happy Bread Pahrump", photo: "images/food-ohappy.webp", alt: "O Happy Bread 파럼프의 베이커리 메뉴", rating: "4.6", ratingSrc: "트립어드바이저",
          meta: "파럼프 · 프렌치 베이커리 · 샌드위치 포장", desc: ["Parisien이나 칠면조 샌드위치, 치킨 팡 바냐 중에서 점심을 골라 포장해요.", "오후 간식으로는 아몬드 크루아상이나 뺑 오 쇼콜라, 까눌레를 챙기기 좋아요."],
          menu: "https://ohappybread.com/wordpress/wp-content/uploads/2025/11/menu-2025-09-17.pdf", map: "https://www.google.com/maps/dir/?api=1&destination=O+Happy+Bread+Pahrump" }
      ] }
    ] },
    { type: "map", label: "지도",
      original: { src: "images/d15-map-original.webp", alt: "라스베이거스 → 파럼프 → 애시 메도스 → 단테스 뷰 → 자브리스키 → 퍼니스 크릭" } },
    { type: "prep", label: "준비·주의", text: ["출발 전 CA-190 및 공원 도로 상태 확인."],
      roads: { routes: [{ hw: ["CA-127", "CA-190"] }], park: "데스밸리 공원 안" },
      links: [["도로 상태 · CA-127·190", "https://roads.dot.ca.gov/roadscell.php?roadnumber=127+190"], ["데스밸리 도로·시설 상태", "https://www.nps.gov/deva/planyourvisit/conditions.htm"], ["주니어 레인저 활동지·배지", "https://www.nps.gov/deva/learn/kidsyouth/junior-ranger.htm"]] },
    { type: "photos", label: "사진", items: [
      { src: "images/p-dvsign.webp", cap: "데스밸리 국립공원", info: "https://en.wikipedia.org/wiki/Death_Valley_National_Park", url: "https://commons.wikimedia.org/wiki/File:Death_Valley_National_Park_Entrance_2009-12-17_(01).jpg" },
      { src: "images/p-ash.webp", cap: "애시 메도스 오아시스", info: "https://en.wikipedia.org/wiki/Ash_Meadows_National_Wildlife_Refuge", url: "https://commons.wikimedia.org/wiki/File:Ash_Meadows_Crystal_Spring_1.jpg" },
      { src: "images/p-dantes.webp", cap: "단테스 뷰", info: "https://en.wikipedia.org/wiki/Dante%27s_View", url: "https://commons.wikimedia.org/wiki/File:Death_Valley_from_Dante%27s_View.jpg" },
      { src: "images/v-zabriskie.webp", cap: "자브리스키 포인트", info: "https://en.wikipedia.org/wiki/Zabriskie_Point", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/cn_blog_influencercontent_haleyplotkin_supplied_dl1a0782.jpg" },
      { src: "images/v-zabfamily.webp", cap: "자브리스키 포인트", info: "https://en.wikipedia.org/wiki/Zabriskie_Point", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/discoveringdeathvalley_stop7_zabriskiepoint_rf_576721759.jpg" }
    ] }
  ],
  map: {
    bounds: { n: 36.62, s: 35.95, w: -117.0, e: -115.05 },
    terrain: [
      { name: "", poly: [[36.62,-116.97],[36.40,-116.88],[36.15,-116.76],[36.02,-116.72],[36.05,-116.80],[36.30,-116.90],[36.55,-117.0]], tone: "salt" },
      { name: "", poly: [[36.45,-116.78],[36.25,-116.70],[36.05,-116.62],[36.0,-116.66],[36.20,-116.76],[36.42,-116.82]], tone: "mtn" },
      { name: "", poly: [[36.40,-115.75],[36.25,-115.62],[36.05,-115.58],[36.0,-115.66],[36.20,-115.72],[36.42,-115.82]], tone: "mtn" }
    ],
    labels: [["스프링 산맥", 36.32, -115.62], ["네바다", 36.50, -115.90]],
    side: { bellagio: "w", dantes: "s" }
  }
};
