/* DAY 07 · 1/16 · 배드워터 → 아티스트 팔레트 → 메스키트 모래언덕 */
TRIP.days.d16 = {
  id: "d16", no: 7, date: "2027-01-16", dow: "토요일", city: "데스밸리", title: "배드워터 → 아티스트 팔레트 → 메스키트 모래언덕",
  cover: { src: "images/v-dunes.webp", alt: "메스키트 모래언덕의 아침", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/discoveringdeathvalley_hero_bookazine_cttc151005115043_019.jpg", info: "https://en.wikipedia.org/wiki/Mesquite_Flat_Sand_Dunes" },
  rows: [
    { t: "08:00–09:00", place: "stovepipe", title: "기상·조식·체크아웃", desc: "물과 활동지 준비 · 스토브파이프 웰스 체크아웃 · 호텔 조식 뷔페 07:00–10:00(유료)" },
    { t: "10:00–11:00", place: "badwater", desc: "가족 산책 · 지금 소금 평원에 얕은 호수가 생겨 있어서, 육각형 소금 무늬는 못 볼 수도 있어요. 대신 물에 비친 산을 봐요" },
    { t: "11:20–12:20", place: "natbridge", desc: "비포장 진입로 개방 확인 · 배드워터에서 약 36분 · 늦어지면 산책 단축" },
    { t: "12:20–13:10", place: "palette", desc: "이동 포함 · 일방통행 도로 · 아티스트 드라이브가 지금(12월) 닫혀 있어요. 그날 열렸을 때만 가고, 닫혀 있으면 퍼니스 크릭으로 바로 가서 점심을 당겨요" },
    { t: "13:30–14:20", place: "furnace", title: "점심 · 퍼니스 크릭", desc: "준비해 간 컵라면·햇반·김 · The Ranch General Store에 전자레인지가 있는지 현장에서 물어봐요 · Wild Rose Tavern에서 간단히 주문하고 뜨거운 물을 부탁해 봐요 · 외부 음식을 먹어도 되는 피크닉 자리에서 먹어요 · 전자레인지도 뜨거운 물도 안 되면 Wild Rose Tavern에서 식사" },
    { t: "14:30–15:00", title: "주니어 레인저", desc: "방문자센터에 활동지 제출·배지 수령 · 당일 배지 수령 확인 필요 · 활동지는 미리 마무리해 한 번에 제출", mission: "deva" },
    { t: "15:40–17:15", place: "mesquite", desc: "산책·일몰 약 16:57 관람" },
    { t: "17:15–18:00", title: "모래언덕에서 휴식", desc: "주차장 가까운 곳에서 간식·방한 준비" },
    { t: "18:00–18:30", q: "목표", title: "메스키트 모래언덕 별보기", desc: "이날 달이 67% 차 있고 새벽 2시까지 떠 있어 은하수는 어렵지만, 달빛에 모래언덕이 환하고 오리온자리 같은 밝은 별자리는 잘 보여요. · 구름·바람에 따라 단축" },
    { t: "18:30 이후", title: "숙소 복귀·숙소에서 저녁", desc: "퍼니스 크릭까지 운전 약 35분 예상. 수영장은 운영시간과 아이들 컨디션에 따라 선택." }
  ],
  legs: [
    { from: "stovepipe", to: "badwater", mode: "운전", time: "약 1시간", basis: "09:00 → 10:00 · 퍼니스 크릭 경유" },
    { from: "badwater", to: "natbridge", mode: "운전", time: "약 36분" },
    { from: "natbridge", to: "palette", mode: "운전", time: "이동 포함", basis: "일방통행 Artists Drive" },
    { from: "palette", to: "furnace", mode: "운전", time: "약 20분", basis: "13:10 → 13:30" },
    { from: "furnace", to: "mesquite", mode: "운전", time: "약 35분", basis: "15:00 → 15:40" }
  ],
  dir: "https://www.google.com/maps/dir/?api=1&origin=Stovepipe+Wells+Village+Hotel&destination=Furnace+Creek+CA&waypoints=Badwater+Basin%7CNatural+Bridge+Trailhead+Death+Valley%7CArtists+Palette+Death+Valley%7CFurnace+Creek+Visitor+Center%7CMesquite+Flat+Sand+Dunes&travelmode=driving",
  path: [[36.6064,-117.1456],[36.58,-117.02],[36.53,-116.95],[36.457,-116.866],[36.40,-116.84],[36.33,-116.83],[36.28,-116.80],[36.2297,-116.7672],[36.27,-116.79],[36.2822,-116.7713],[36.28,-116.79],[36.31,-116.82],[36.34,-116.81],[36.3646,-116.8077],[36.39,-116.83],[36.42,-116.85],[36.457,-116.866],[36.50,-116.92],[36.55,-116.98],[36.60,-117.08],[36.6066,-117.1162]],
  sections: [
    { type: "parking", label: "주차", lots: [{ g: "데스밸리", k: "가까운 곳", n: "배드워터 주차장", fee: "입장료에 포함", d: "1/15에 낸 입장료($30, 7일)로 그대로 이용해요", q: "Badwater Basin Parking, Death Valley, CA" }, { g: "데스밸리", k: "가까운 곳", n: "내추럴 브리지 주차장", fee: "입장료에 포함", d: "들어가는 길이 비포장이에요", q: "Natural Bridge Trailhead, Death Valley, CA" }, { g: "데스밸리", k: "가까운 곳", n: "아티스트 팔레트 주차장", fee: "입장료에 포함", q: "Artists Palette, Death Valley, CA" }, { g: "데스밸리", k: "가까운 곳", n: "메스키트 모래언덕 주차장", fee: "입장료에 포함", q: "Mesquite Flat Sand Dunes Parking, Death Valley, CA" }] },
    { type: "map", label: "지도",
      original: { src: "images/d16-map-original.webp", alt: "스토브파이프 웰스 → 퍼니스 크릭 → 배드워터 → 내추럴 브리지 → 아티스트 팔레트 → 퍼니스 크릭 → 메스키트 모래언덕" } },
    { type: "guide", label: "관람 안내", cards: [
      { n: "배드워터", ko: ["데스밸리 국립공원", "https://ko.wikipedia.org/wiki/%EB%8D%B0%EC%8A%A4_%EB%B0%B8%EB%A6%AC_%EA%B5%AD%EB%A6%BD%EA%B3%B5%EC%9B%90"], items: [
        ["볼거리", "북아메리카에서 가장 낮은 땅이에요. 바다보다 86m 낮아요."],
        ["아이와", "뒤쪽 절벽 높은 곳에 '바다 높이' 표지판이 있어요. 그만큼 아래에 서 있는 거예요. 소금 바닥의 육각형 무늬도 찾아봐요. 물이 차 있으면 무늬 대신 물에 비친 산을 봐요."] ] },
      { n: "내추럴 브리지", ko: ["데스밸리 국립공원", "https://ko.wikipedia.org/wiki/%EB%8D%B0%EC%8A%A4_%EB%B0%B8%EB%A6%AC_%EA%B5%AD%EB%A6%BD%EA%B3%B5%EC%9B%90"], items: [
        ["볼거리", "물이 바위를 깎아 만든 커다란 돌다리예요."],
        ["동선", "주차장에서 약 800m 자갈 오르막이에요. 다리까지 갔다가 돌아와요."] ] },
      { n: "아티스트 팔레트", ko: ["데스밸리 국립공원", "https://ko.wikipedia.org/wiki/%EB%8D%B0%EC%8A%A4_%EB%B0%B8%EB%A6%AC_%EA%B5%AD%EB%A6%BD%EA%B3%B5%EC%9B%90"], items: [
        ["볼거리", "땅속 광물 때문에 언덕이 분홍, 초록, 보라, 노랑으로 물들어 물감 팔레트처럼 보여요."],
        ["아이와", "몇 가지 색이 보이는지 세어 봐요."] ] },
      { n: "메스키트 모래언덕", ko: ["데스밸리 국립공원", "https://ko.wikipedia.org/wiki/%EB%8D%B0%EC%8A%A4_%EB%B0%B8%EB%A6%AC_%EA%B5%AD%EB%A6%BD%EA%B3%B5%EC%9B%90"], items: [
        ["볼거리", "데스밸리에서 가장 찾기 쉬운 모래언덕이에요. 가장 높은 언덕은 30m쯤 돼요."],
        ["아이와", "모래 위 작은 동물 발자국을 찾아봐요. 해가 지면 별이 하나씩 나타나요."] ] }
    ] },
    { type: "meals", label: "식사", groups: [
      { tag: "점심", detail: "13:30–14:20 · 퍼니스 크릭", note: "컵라면 + 햇반 + 김 · 전자레인지와 뜨거운 물은 현장에서 되는지 물어봐야 해요.", alt: [
        { name: "Wild Rose Tavern", photo: "images/food-wildrose.webp", alt: "Wild Rose Tavern 매장 안", how: "매장 식사", meta: "퍼니스 크릭 · The Ranch at Death Valley · 토요일 12:00–22:00", desc: ["간단한 음식을 주문하고 뜨거운 물을 부탁해 봐요.", "프레첼 스틱 $12, 나초 $14, 치킨 시저 랩 $15", "전자레인지도 뜨거운 물도 안 되면 여기서 식사해요."],
          menu: "https://www.oasisatdeathvalley.com/content/uploads/2026/11/Wild-Rose-Tavern.pdf", map: "https://www.google.com/maps/dir/?api=1&destination=Wild+Rose+Tavern+Furnace+Creek" }
      ], altLabel: "안 되면 · 여기서 식사" }
    ] },
    { type: "prep", label: "준비·주의", cards: [
      { n: "준비물", items: [
        ["신발", "배드워터 소금 바닥과 내추럴 브리지 자갈길이 거칠어요. 운동화를 신어요."],
        ["모래언덕", "여벌 양말과 신발 속 모래를 털 작은 수건을 챙겨요."],
        ["밤", "해가 지면 기온이 빠르게 떨어져요. 두꺼운 겉옷, 모자, 손전등을 챙겨요."],
        ["배지", "주니어 레인저 활동지를 끝내 두고 방문자센터에 가져가요."],
        ["점심", "컵라면, 햇반, 김, 젓가락, 뜨거운 물을 담을 보온병을 챙겨요."] ] },
      { n: "주의", items: [
        ["도로", "아티스트 드라이브와 단테스 뷰 가는 길이 12월 현재 닫혀 있어요. 그날 공원 안내에서 열렸는지 봐요."],
        ["물", "걷는 동안 물을 자주 마셔요. 건조해서 목마른 걸 잘 못 느껴요."] ] } ], text: [],
      roads: { routes: [{ hw: ["CA-190"] }], park: "데스밸리 공원 안" },
      links: [["데스밸리 도로·시설 상태", "https://www.nps.gov/deva/planyourvisit/conditions.htm"], ["주니어 레인저 활동지·배지", "https://www.nps.gov/deva/learn/kidsyouth/junior-ranger.htm"]] },
    { type: "photos", label: "사진", items: [
      { src: "images/v-badwatersign.webp", cap: "배드워터 소금평원", info: "https://en.wikipedia.org/wiki/Badwater_Basin", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/discoveringdeathvalley_stop8_badwaterbasin_rf_569184953.jpg" },
      { src: "images/p-natbridge.webp", cap: "내추럴 브리지", info: "https://ko.wikipedia.org/wiki/%EB%8D%B0%EC%8A%A4_%EB%B0%B8%EB%A6%AC_%EA%B5%AD%EB%A6%BD%EA%B3%B5%EC%9B%90", url: "https://commons.wikimedia.org/wiki/File:Natural_Bridge_Canyon_Death_Valley.jpg" },
      { src: "images/p-palette.webp", cap: "아티스트 팔레트", info: "https://en.wikipedia.org/wiki/Artists_Drive", url: "https://commons.wikimedia.org/wiki/File:Artists_Drive,_Death_Valley.jpg" },
      { src: "images/v-dunes2.webp", cap: "메스키트 모래언덕", info: "https://en.wikipedia.org/wiki/Mesquite_Flat_Sand_Dunes", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/discoveringdeathvalley_stop5_mesquiteflatsanddunes_rm_737456697.jpg" },
      { src: "images/v-dunes.webp", cap: "메스키트 모래언덕", info: "https://en.wikipedia.org/wiki/Mesquite_Flat_Sand_Dunes", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/discoveringdeathvalley_hero_bookazine_cttc151005115043_019.jpg" },
      { src: "images/d16-stars.webp", cap: "메스키트 모래언덕 · 오리온자리", info: "https://pauld.photo/the-story-behind-the-image-death-valley-dunes-at-night/" }
    ] }
  ],
  map: {
    bounds: { n: 36.68, s: 36.14, w: -117.34, e: -116.58 },
    terrain: [
      { name: "", poly: [[36.66,-116.98],[36.50,-116.90],[36.35,-116.84],[36.22,-116.79],[36.20,-116.83],[36.35,-116.88],[36.50,-116.96],[36.64,-117.05]], tone: "salt" },
      { name: "", poly: [[36.60,-117.14],[36.62,-117.09],[36.60,-117.07],[36.58,-117.11]], tone: "mtn" },
      { name: "", poly: [[36.45,-116.80],[36.30,-116.77],[36.20,-116.72],[36.20,-116.69],[36.32,-116.72],[36.46,-116.76]], tone: "mtn" }
    ],
    labels: [["데스밸리", 36.32, -116.95]],
    side: { furnace: "w", palette: "w", natbridge: "e", badwater: "w", stovepipe: "s", mesquite: "s" }
  }
};
