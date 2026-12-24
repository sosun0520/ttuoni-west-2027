/* DAY 06 · 1/15 · 라스베이거스 → 애시 메도스 → 데스밸리 */
TRIP.days.d15 = {
  id: "d15", no: 6, date: "2027-01-15", dow: "금요일", city: "데스밸리", title: "라스베이거스 → 애시 메도스 → 데스밸리",
  cover: { src: "images/v-zabriskie.webp", alt: "해 뜨는 자브리스키 포인트", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/cn_blog_influencercontent_haleyplotkin_supplied_dl1a0782.jpg", info: "https://en.wikipedia.org/wiki/Zabriskie_Point" },
  rows: [
    { t: "08:00", title: "기상·조식", desc: "체크아웃 준비" },
    { t: "09:00", place: "bellagio", title: "라스베이거스 출발", desc: "벨라지오 숙소 주차장에서 출발" },
    { t: "10:15–11:00", place: "pahrump", title: "파럼프 점심·충전", desc: "데스밸리 들어가기 전 마지막 큰 마을이에요. 데스밸리 안은 급속 충전기가 없고 식당이 거의 없어서, 여기서 배터리를 가득 채우고 점심을 포장해요. 간식과 물도 넉넉히 사요." },
    { t: "11:40–13:20", place: "ashmeadows", desc: "방문객 센터에서 무료 활동책을 받아 산책로에서 퍼피시를 보며 풀고, 다 풀면 방문객 센터에서 배지를 받아요 · 한국어로 써도 된다고 답장 받았어요 · 온이는 색칠 종이도 있어요 · 겨울비로 길이 막힐 수 있어 전날 확인", mission: "ash" },
    { t: "14:40–15:10", place: "dantes", desc: "올라가는 길이 지금(12월) 닫혀 있어요 · 그날 열렸을 때만 가고, 닫혀 있으면 자브리스키로 바로 가요 · 늦어지면 생략", fixed: true },
    { t: "15:50–16:50", place: "zabriskie", desc: "일몰 16:55 · 해가 낮아질수록 주름진 언덕이 금빛·주황빛으로 변해요." },
    { t: "16:50–17:30", place: "stovepipe", title: "숙소로 이동·체크인", desc: "스토브파이프 웰스 빌리지 호텔 · 자브리스키에서 퍼니스 크릭을 지나 약 40분 · 체크인 16:00부터", stay: "sw" },
    { t: "18:00–19:00", place: "stovepipe", title: "저녁 · 호텔 식당", desc: "호텔 안 Toll Road Restaurant · 영업시간은 체크인할 때 확인해요" },
    { t: "19:00–19:40", q: "목표", place: "mesquite", title: "메스키트 모래언덕 별보기", desc: "숙소에서 차로 약 5분 · 이날 달이 반쯤(53%) 차 있고 새벽 1시쯤 져서 은하수는 어렵지만, 오리온자리 같은 밝은 별자리는 잘 보여요 · 손전등·두꺼운 겉옷 · 구름·바람에 따라 단축" },
    { t: "19:40 이후", place: "stovepipe", title: "숙소 휴식", desc: "스토브파이프 웰스에서 쉬어요." }
  ],
  legs: [
    { from: "bellagio", to: "pahrump", mode: "운전", time: "약 1시간 15분", basis: "09:00 → 10:15" },
    { from: "pahrump", to: "ashmeadows", mode: "운전", time: "약 40분", basis: "11:00 → 11:40" },
    { from: "ashmeadows", to: "dantes", mode: "운전", time: "약 1시간 20분", basis: "13:20 → 14:40 · 도로 개방 시" },
    { from: "dantes", to: "zabriskie", mode: "운전", time: "약 51분" },
    { from: "zabriskie", to: "stovepipe", mode: "운전", time: "약 40분", basis: "16:50 → 17:30" },
    { from: "stovepipe", to: "mesquite", mode: "운전", time: "약 5분", basis: "19:00 · 별보기" }
  ],
  dir: "https://www.google.com/maps/dir/?api=1&origin=Bellagio+Las+Vegas&destination=Stovepipe+Wells+Village+Hotel&waypoints=Pahrump+NV%7CAsh+Meadows+National+Wildlife+Refuge%7CDantes+View+CA%7CZabriskie+Point&travelmode=driving",
  path: [[36.1126,-115.1767],[36.06,-115.30],[36.08,-115.55],[36.15,-115.80],[36.2083,-115.9839],[36.30,-116.12],[36.4240,-116.3220],[36.30,-116.41],[36.33,-116.55],[36.37,-116.66],[36.30,-116.70],[36.2203,-116.7258],[36.30,-116.70],[36.37,-116.66],[36.4204,-116.8102],[36.457,-116.866],[36.53,-116.95],[36.58,-117.02],[36.6064,-117.1456],[36.6066,-117.1162]],
  sections: [
    { type: "guide", label: "관람 안내", cards: [
      { n: "애시 메도스 · 퍼피시", items: [
        ["볼거리", "퍼피시는 손가락 한 마디만 한 작은 물고기예요. 이 사막의 따뜻한 샘에만 살아요. 샘물이 1년 내내 따뜻해서 겨울에도 헤엄치는 모습을 볼 수 있어요."],
        ["아이와", "크리스털 스프링 나무 데크 산책로에서 맑은 물속을 들여다보며 찾아요. 1월에는 은회색이에요. 수컷이 파랗게 빛나는 건 봄부터예요."],
        ["동선", "데블스 홀은 철망 너머 깊은 구멍이라 물고기가 거의 안 보여요. 크리스털 스프링에 시간을 더 써요."] ] },
      { n: "단테스 뷰", ko: ["데스밸리 국립공원", "https://ko.wikipedia.org/wiki/%EB%8D%B0%EC%8A%A4_%EB%B0%B8%EB%A6%AC_%EA%B5%AD%EB%A6%BD%EA%B3%B5%EC%9B%90"], items: [
        ["볼거리", "해발 약 1,670m 전망대예요. 바로 아래 배드워터(해발 -86m)와 높이 차가 1.7km가 넘어요. 하얀 소금 평원과 맞은편 산줄기가 한눈에 보여요."],
        ["아이와", "차로 전망대 바로 앞까지 올라가서 거의 걷지 않아요. 다음 날 갈 배드워터 소금 평원을 위에서 미리 찾아봐요."],
        ["준비", "1월에는 바람이 세고 아래보다 꽤 추워요. 차에서 내리기 전에 겉옷을 챙겨요."] ] },
      { n: "자브리스키 포인트", ko: ["데스밸리 국립공원", "https://ko.wikipedia.org/wiki/%EB%8D%B0%EC%8A%A4_%EB%B0%B8%EB%A6%AC_%EA%B5%AD%EB%A6%BD%EA%B3%B5%EC%9B%90"], items: [
        ["볼거리", "아주 오래전 호수 바닥에 쌓인 흙이 깎여서 생긴 주름진 언덕이에요. 해가 낮아지면 금빛과 주황빛으로 물들어요."],
        ["아이와", "주차장에서 포장된 오르막길로 5분쯤 걸으면 전망대예요. 유모차도 갈 수 있지만 경사가 조금 있어요."] ] },
      { n: "메스키트 모래언덕", ko: ["데스밸리 국립공원", "https://ko.wikipedia.org/wiki/%EB%8D%B0%EC%8A%A4_%EB%B0%B8%EB%A6%AC_%EA%B5%AD%EB%A6%BD%EA%B3%B5%EC%9B%90"], items: [
        ["볼거리", "데스밸리에서 가장 찾기 쉬운 모래언덕이에요. 가장 높은 언덕은 30m쯤 돼요."],
        ["아이와", "모래 위 작은 동물 발자국을 찾아봐요. 밤에는 손전등을 들고 모래 위에서 별자리를 찾아봐요."] ] }
    ] },
    { type: "parking", label: "주차", lots: [{ g: "애시 메도스", k: "가까운 곳 · 무료", n: "애시 메도스 방문자센터 주차장", fee: "무료", d: "산책로가 주차장 앞에서 바로 시작해요", q: "Ash Meadows National Wildlife Refuge Visitor Center, Amargosa Valley, NV" }, { g: "데스밸리", k: "가까운 곳", n: "단테스 뷰 주차장", fee: "데스밸리 입장료 $30 (차 1대, 7일)", d: "이 입장료 한 번으로 데스밸리 안 주차장은 모두 이용해요", q: "Dantes View, Death Valley, CA" }, { g: "데스밸리", k: "가까운 곳", n: "자브리스키 포인트 주차장", fee: "입장료에 포함", q: "Zabriskie Point Parking, Death Valley, CA" }, { g: "데스밸리", n: "근처 무료 주차 없음", d: "공원 안은 입장료 하나로 따로 주차비가 없어요", nolink: true }] },
    { type: "meals", label: "식사", groups: [
      { tag: "점심", detail: "10:15–11:00 · 파럼프 포장", label: "확정", items: [
        { name: "O Happy Bread Pahrump", photo: "images/food-ohappy.webp", alt: "O Happy Bread 파럼프의 베이커리 메뉴", rating: "4.6", ratingSrc: "트립어드바이저",
          meta: "파럼프 · 1231 E Basin Ave · 프렌치 베이커리 · 매일 07:00–19:00", desc: ["Parisien이나 칠면조 샌드위치, 치킨 팡 바냐 중에서 점심을 골라 포장해요.", "오후 간식으로는 아몬드 크루아상이나 뺑 오 쇼콜라, 까눌레를 챙기기 좋아요."], kidsRec: "Parisien(햄·치즈·버터) $15.60, 햄치즈 크루아상 $14.40",
          how: "포장 주문", pre: true, menu: "https://ohappybread.com/wordpress/wp-content/uploads/2025/11/menu-2025-09-17.pdf", map: "https://www.google.com/maps/dir/?api=1&destination=O+Happy+Bread+Pahrump",
          order: "https://order.online/store/o-happy-bread-pahrump-1479903" }
      ] }
    ] },
    { type: "map", label: "지도",
      original: { src: "images/d15-map-original.webp", alt: "라스베이거스 → 파럼프 → 애시 메도스 → 단테스 뷰 → 자브리스키 → 스토브파이프 웰스 → 메스키트 모래언덕" } },
    { type: "prep", label: "준비·주의", cards: [
      { n: "준비물", items: [
        ["옷", "단테스 뷰는 바람이 세고 아래보다 훨씬 추워요. 바람막이와 겉옷을 차에 둬요."],
        ["먹을 것", "물은 1인 2L 넘게, 간식은 넉넉히 챙겨요. 데스밸리 안에는 가게가 거의 없어요."],
        ["햇빛", "겨울에도 햇빛이 강해요. 선크림, 선글라스, 모자를 챙겨요."],
        ["차", "파럼프에서 95% 이상 채워요. 스토브파이프 웰스 완속 충전에 쓸 J1772 어댑터를 챙겨요."],
        ["모래언덕", "여벌 양말과 신발 속 모래를 털 작은 수건을 챙겨요."],
        ["밤", "해가 지면 기온이 빠르게 떨어져요. 두꺼운 겉옷, 모자, 손전등을 챙겨요."],
        ["배지", "애시 메도스와 데스밸리 활동지를 챙겨요."] ] },
      { n: "주의", items: [
        ["도로", "출발 전 CA-190과 공원 도로 상태를 확인해요."],
        ["휴대폰", "데스밸리 안은 휴대폰이 거의 안 터져요. 구글 지도에서 데스밸리 지역을 오프라인 지도로 미리 받아 둬요."] ] } ], text: [],
      roads: { routes: [{ hw: ["CA-127", "CA-190"] }], park: "데스밸리 공원 안" },
      links: [["도로 상태 · CA-127·190", "https://roads.dot.ca.gov/roadscell.php?roadnumber=127+190"], ["데스밸리 도로·시설 상태", "https://www.nps.gov/deva/planyourvisit/conditions.htm"], ["주니어 레인저 활동지·배지", "https://www.nps.gov/deva/learn/kidsyouth/junior-ranger.htm"]] },
    { type: "photos", label: "사진", items: [
      { src: "images/p-dvsign.webp", cap: "데스밸리 국립공원", info: "https://ko.wikipedia.org/wiki/%EB%8D%B0%EC%8A%A4_%EB%B0%B8%EB%A6%AC_%EA%B5%AD%EB%A6%BD%EA%B3%B5%EC%9B%90", url: "https://commons.wikimedia.org/wiki/File:Death_Valley_National_Park_Entrance_2009-12-17_(01).jpg" },
      { src: "images/p-ash.webp", cap: "애시 메도스 오아시스", info: "https://en.wikipedia.org/wiki/Ash_Meadows_National_Wildlife_Refuge", url: "https://commons.wikimedia.org/wiki/File:Ash_Meadows_Crystal_Spring_1.jpg" },
      { src: "images/p-dantes.webp", cap: "단테스 뷰", info: "https://en.wikipedia.org/wiki/Dante%27s_View", url: "https://commons.wikimedia.org/wiki/File:Death_Valley_from_Dante%27s_View.jpg" },
      { src: "images/v-zabriskie.webp", cap: "자브리스키 포인트", info: "https://en.wikipedia.org/wiki/Zabriskie_Point", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/cn_blog_influencercontent_haleyplotkin_supplied_dl1a0782.jpg" },
      { src: "images/v-zabfamily.webp", cap: "자브리스키 포인트", info: "https://en.wikipedia.org/wiki/Zabriskie_Point", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/discoveringdeathvalley_stop7_zabriskiepoint_rf_576721759.jpg" },
      { src: "images/v-dunes2.webp", cap: "메스키트 모래언덕", info: "https://en.wikipedia.org/wiki/Mesquite_Flat_Sand_Dunes", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/discoveringdeathvalley_stop5_mesquiteflatsanddunes_rm_737456697.jpg" },
      { src: "images/v-dunes.webp", cap: "메스키트 모래언덕", info: "https://en.wikipedia.org/wiki/Mesquite_Flat_Sand_Dunes", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/discoveringdeathvalley_hero_bookazine_cttc151005115043_019.jpg" },
      { src: "images/d16-stars.webp", cap: "메스키트 모래언덕 · 오리온자리", info: "https://pauld.photo/the-story-behind-the-image-death-valley-dunes-at-night/" }
    ] }
  ],
  map: {
    bounds: { n: 36.72, s: 35.95, w: -117.62, e: -115.05 },
    terrain: [
      { name: "", poly: [[36.62,-116.97],[36.40,-116.88],[36.15,-116.76],[36.02,-116.72],[36.05,-116.80],[36.30,-116.90],[36.55,-117.0]], tone: "salt" },
      { name: "", poly: [[36.45,-116.78],[36.25,-116.70],[36.05,-116.62],[36.0,-116.66],[36.20,-116.76],[36.42,-116.82]], tone: "mtn" },
      { name: "", poly: [[36.40,-115.75],[36.25,-115.62],[36.05,-115.58],[36.0,-115.66],[36.20,-115.72],[36.42,-115.82]], tone: "mtn" }
    ],
    labels: [["스프링 산맥", 36.32, -115.62], ["네바다", 36.50, -115.90]],
    side: { bellagio: "w", dantes: "s", stovepipe: "e", mesquite: "e" }
  }
};
