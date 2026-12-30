/* DAY 08 · 1/17 · 데스밸리 → LA */
window.TRIP = window.TRIP || {};
TRIP.days = TRIP.days || {};
TRIP.days.d17 = {
  id: "d17", no: 8, date: "2027-01-17", dow: "일요일", city: "LA", title: "데스밸리 → LA",
  cover: { src: "images/v-redrock.webp", alt: "레드록 캐니언 주립공원의 붉은 절벽", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/discoveringdeathvalley_stop3_redrockcanyonstatepark_rf_92996815resized.jpg", info: "https://www.parks.ca.gov/?page_id=631" },
  choice: {
    key: "whitney-route",
    prompt: "출발 전 도로 상태와 날씨를 보고 한 가지를 골라요. 두 안 모두 레드록 캐니언을 거쳐 LA로 가요.",
    options: [
      {
        id: "A", label: "A안", name: "휘트니산 조망", short: "휘트니산", sub: "론파인 점심", color: "#e07a3f",
        when: "맑고 산을 보고 싶을 때", lunchAt: "론파인",
        rows: [
          { t: "08:00", title: "기상·조식", desc: "체크아웃 준비" },
          { t: "09:00", place: "furnace", act: "출발", desc: "A안 · CA-190 서쪽으로" },
          { t: "10:35", title: "파더 크롤리 전망대", desc: "도로 상태와 시간 확인", place: "crowley" },
          { t: "11:30–12:20", title: "론파인 점심·충전", desc: "Alabama Hills Cafe & Bakery (1순위) 또는 The Grill · 물과 간식 보충", place: "lonepine", meal: "alabamacafe" },
          { t: "12:30–13:30", title: "휘트니산 조망·앨라배마 힐스", desc: "낮은 지대에서 조망", place: "alabama" },
          { t: "15:20–16:00", desc: "가까운 전망 지점 산책 · 당일 배지 수령 확인 필요", place: "redrock", mission: "redrock" },
          { t: "16:40–17:05", title: "모하비 · 충전", desc: "화장실·멀미 휴식", place: "mojave" },
          { t: "19:00–19:30", q: "예상", title: "LA 도착", desc: "에어비앤비 예약 완료 · La Cienega Park 근처 · 교통과 휴식에 따라 조정 · 저녁은 LA에서 한식", place: "la", stay: "la" }
        ],
        path: [[36.457,-116.866],[36.53,-116.95],[36.606,-117.146],[36.45,-117.24],[36.38,-117.31],[36.36,-117.40],[36.339,-117.468],[36.355,-117.556],[36.36,-117.70],[36.37,-117.86],[36.49,-117.87],[36.58,-118.04],[36.606,-118.063],[36.598,-118.112],[36.606,-118.063],[36.45,-118.02],[36.282,-118.005],[36.05,-117.95],[35.81,-117.87],[35.63,-117.88],[35.48,-117.93],[35.373,-117.993],[35.20,-118.10],[35.052,-118.174],[34.90,-118.16]],
        legs: [
          { from: "furnace", to: "crowley", mode: "운전", time: "약 1시간 35분", basis: "09:00 → 10:35" },
          { from: "crowley", to: "lonepine", mode: "운전", time: "약 55분", basis: "10:35 → 11:30" },
          { from: "lonepine", to: "alabama", mode: "운전", time: "약 10분", basis: "12:20 → 12:30" },
          { from: "alabama", to: "redrock", mode: "운전", time: "약 1시간 50분", basis: "13:30 → 15:20" },
          { from: "redrock", to: "la", mode: "운전", time: "약 2시간 30분–3시간", basis: "16:00 → 19:00–19:30 · 충전 25분 포함" }
        ],
        dir: "https://www.google.com/maps/dir/?api=1&origin=Furnace+Creek+CA&destination=Los+Angeles+CA&travelmode=driving&waypoints=Father+Crowley+Vista+Point%7CLone+Pine+CA%7CAlabama+Hills+CA%7CRed+Rock+Canyon+State+Park+CA",
        facts: [["점심", "론파인"], ["LA 도착", "19:00–19:30 예상"]]
      },
      {
        id: "B", label: "B안", name: "리지크레스트 경유", short: "리지크레스트", sub: "휘트니산 생략", color: "#2f6db5",
        when: "이동 부담을 줄이고 싶을 때", lunchAt: "리지크레스트",
        rows: [
          { t: "08:00", title: "기상·조식", desc: "체크아웃 준비" },
          { t: "09:00", place: "furnace", act: "출발", desc: "CA-190 서쪽 · 파나민트 밸리 방향" },
          { t: "오전", est: "11:05–11:25", title: "트로나 경유", desc: "온이 컨디션에 맞춰 휴식", place: "trona" },
          { t: "점심", est: "12:00–13:00", title: "리지크레스트 점심", desc: "Chen’s Sushi & Kitchen (1순위) 또는 Classic Gyros · 물과 간식 보충", place: "ridgecrest", meal: "chens" },
          { t: "점심 뒤", est: "13:15–13:50", title: "인요컨 · 충전", desc: "리지크레스트에서 차로 약 15분" },
          { t: "오후", est: "14:25–15:05", desc: "짧은 산책 · 당일 배지 수령 가능 여부 확인", place: "redrock", mission: "redrock" },
          { t: "늦은 오후", est: "15:45–16:10", title: "모하비 · 충전", desc: "화장실·멀미 휴식", place: "mojave" },
          { t: "이후", est: "18:00–18:30", title: "LA 도착", desc: "에어비앤비 예약 완료 · La Cienega Park 근처 · 교통과 휴식에 따라 조정 · 저녁은 LA에서 한식", place: "la", stay: "la" }
        ],
        path: [[36.457,-116.866],[36.53,-116.95],[36.606,-117.146],[36.45,-117.24],[36.38,-117.31],[36.36,-117.40],[36.22,-117.33],[36.05,-117.24],[35.90,-117.30],[35.763,-117.372],[35.70,-117.52],[35.622,-117.671],[35.647,-117.81],[35.63,-117.88],[35.48,-117.93],[35.373,-117.993],[35.20,-118.10],[35.052,-118.174],[34.90,-118.16]],
        legs: [
          { from: "furnace", to: "trona", mode: "운전", time: "약 2시간", basis: "09:00 → 11:05" },
          { from: "trona", to: "ridgecrest", mode: "운전", time: "약 30분", basis: "11:25 → 11:55" },
          { from: "ridgecrest", to: "redrock", mode: "운전", time: "약 40분", basis: "13:00 → 인요컨 충전 35분 → 14:25" },
          { from: "redrock", to: "la", mode: "운전", time: "약 2시간 30분–3시간", basis: "15:05 → 18:00–18:30 · 충전 25분 포함" }
        ],
        dir: "https://www.google.com/maps/dir/?api=1&origin=Furnace+Creek+CA&destination=Los+Angeles+CA&travelmode=driving&waypoints=Trona+CA%7CRidgecrest+CA%7CRed+Rock+Canyon+State+Park+CA",
        facts: [["점심", "리지크레스트"], ["LA 도착", "18:00–18:30 예상"]]
      }
    ]
  },
  sections: [
    { type: "parking", label: "주차", lots: [{ g: "데스밸리 서쪽", k: "가까운 곳", n: "파더 크롤리 전망대 주차장", fee: "입장료에 포함", d: "A안", q: "Father Crowley Vista Point, CA-190, CA", opt: "A" }, { g: "론파인", k: "가까운 곳 · 무료", n: "앨라배마 힐스 주차", fee: "무료", d: "A안 · 무비 로드의 지정 주차 구역에 세워요", q: "Alabama Hills Movie Road, Lone Pine, CA", opt: "A" }, { g: "리지크레스트", k: "가까운 곳 · 무료", n: "Saigon Flavor 주차장", fee: "무료 (식당 손님)", d: "B안 · 점심", q: "Saigon Flavor, Ridgecrest, CA", opt: "B" }, { g: "레드록 캐니언", k: "가까운 곳", n: "레드록 캐니언 방문자센터 주차장", fee: "하루 $6", d: "두 코스 모두 들러요", q: "Red Rock Canyon State Park Visitor Center, Cantil, CA" }, { g: "레드록 캐니언", n: "근처 무료 주차 없음", d: "공원 안은 모두 하루 이용료를 내요", nolink: true }] },
    { type: "meals", label: "식사", groups: [
      { tag: "점심", opt: "A", detail: "A안 · 론파인 · 11:30–12:20", label: "1순위", items: [
        { id: "alabamacafe", name: "Alabama Hills Cafe & Bakery", photo: "images/food-alabama.webp", alt: "Alabama Hills Cafe 음식", rating: "4.5", ratingSrc: "원더로그", how: "매장 식사", meta: "론파인 · 111 W Post St · 아침·점심 · 05:00–15:00 · 수요일 휴무", desc: ["직접 굽는 빵으로 만든 샌드위치와 샐러드"], menu: "https://www.alabamahillscafe.com/menu", map: "https://www.google.com/maps/dir/?api=1&destination=Alabama+Hills+Cafe+%26+Bakery+Lone+Pine+CA" }
      ], alt: [
        { name: "The Grill", photo: "images/food-grill.webp", alt: "론파인 The Grill 매장", rating: "4.2", ratingSrc: "원더로그", how: "매장 식사", meta: "론파인 · 446 S Main St · 버거·립 · 매일 11:00–21:00", kidsMenu: "맥앤치즈, 치킨 스트립, 그릴드 치즈 (2019년 메뉴판 기준)", menu: "https://lonepinechamber.org/wp-content/uploads/2019/02/TheGrillMenuLP2019.pdf", map: "https://www.google.com/maps/dir/?api=1&destination=The+Grill+Lone+Pine+CA" }
      ], altLabel: "2순위" },
      { tag: "점심", opt: "B", detail: "B안 · 리지크레스트 · 12:00–13:00", label: "1순위", items: [
        { id: "chens", name: "Chen’s Sushi & Kitchen", photo: "images/food-chens.webp", alt: "Chen’s 롤과 사시미", how: "매장 식사", meta: "리지크레스트 · 945 N Norma St · 일식 · 일요일 11:00–21:00", rec: "스시, 라멘, 교자", map: "https://www.google.com/maps/dir/?api=1&destination=Chen%27s+Sushi+%26+Kitchen+Ridgecrest+CA" }
      ], alt: [
        { name: "Classic Gyros Mediterranean Grill", photo: "images/food-gyros.webp", alt: "Classic Gyros 팔라펠 메뉴", rating: "4.5", ratingSrc: "리지크레스트 가이드", how: "매장 식사", meta: "리지크레스트 · 1140 N China Lake Blvd · 지중해식 · 매일 10:30–20:00", desc: ["보울 $14.49, 피타 $11.59"], kidsMenu: "키즈 보울 $5.49 (12세 이하)", menu: "https://www.classicgyros.net/menu", map: "https://www.google.com/maps/dir/?api=1&destination=Classic+Gyros+Mediterranean+Grill+Ridgecrest+CA",
          order: "https://order.toasttab.com/online/ridgecrest" }
      ], altLabel: "2순위" },
      { tag: "저녁", detail: "LA 도착 후", note: "LA에서 한식 · 식당은 숙소를 정한 뒤 골라요." }
    ] },
    { type: "map", label: "지도",
      original: { src: "images/d17-map-original.jpg", alt: "A 휘트니산 조망 · 론파인과 앨라배마 힐스 경유 / B 휘트니산 생략 · 트로나와 리지크레스트 경유. 두 코스 모두 레드록 캐니언을 거쳐 LA로 이동해요.", legend: [["A안", "#e07a3f"], ["B안", "#2f6db5"], ["공통", "#16a36e"]] } },
    { type: "guide", label: "관람 안내", cards: [
      { n: "파더 크롤리 전망대", items: [
        ["볼거리", "레인보우 캐니언이 내려다보이는 곳이에요. 협곡 벽이 여러 색 줄무늬로 쌓여 있어요."],
        ["아이와", "가끔 전투기가 협곡 사이로 낮게 날아가요. 소리가 크니 귀를 막을 준비를 해요."] ] },
      { n: "휘트니산 · 앨라배마 힐스", ko: ["휘트니산", "https://ko.wikipedia.org/wiki/%ED%9C%98%ED%8A%B8%EB%8B%88%EC%82%B0"], items: [
        ["볼거리", "휘트니산은 알래스카를 빼면 미국에서 가장 높은 산이에요. 높이가 약 4,421m예요."],
        ["아이와", "앨라배마 힐스는 둥근 바위 언덕이라 서부 영화를 많이 찍었어요. 바위 사이 아치 구멍 너머로 휘트니산을 찾아봐요."] ] },
      { n: "레드록 캐니언", items: [
        ["볼거리", "붉은 절벽과 흰 바위가 줄무늬처럼 쌓인 협곡이에요."],
        ["아이와", "영화 쥬라기 공원에서 공룡 화석을 발굴하는 장면을 여기서 찍었어요. 화석 찾는 놀이를 해 봐요."] ] }
    ] },
    { type: "prep", label: "준비·주의", cards: [
      { n: "준비물", items: [
        ["차", "데스밸리에서 나오면 론파인이나 인요컨이 첫 슈퍼차저예요. 그 전에는 급속 충전기가 없어요."],
        ["옷", "파더 크롤리 전망대는 높고 바람이 세요. 겉옷을 손닿는 곳에 둬요."],
        ["배지", "레드록 캐니언 주니어 레인저는 7–12세라 서빈이만 해요."] ] },
      { n: "주의", items: [
        ["도로", "출발 직전 NPS·Caltrans에서 서쪽 길을 확인해요. 막혔으면 돌아가는 길에 맞춰 쉬는 곳과 도착 시각을 바꿔요."],
        ["A안·B안", "맑고 산을 보고 싶으면 A안, 이동을 줄이려면 B안이에요. 두 길이 열렸는지 따로 확인해요."],
        ["긴 운전", "LA까지 하루 종일 달려요. 2시간마다 쉬어 가요."] ] } ],
      roads: { routes: [
        { opt: "A", hw: ["CA-190", "CA-136", "US-395", "CA-14"] },
        { opt: "B", hw: ["CA-190", "CA-178", "US-395", "CA-14"] }], park: "데스밸리 공원 안" }, text: [],
      links: [
        ["A안 도로 상태 · CA-190·136·US-395·CA-14", "https://roads.dot.ca.gov/roadscell.php?roadnumber=190+136+395+14"],
        ["B안 도로 상태 · CA-190·178·US-395·CA-14", "https://roads.dot.ca.gov/roadscell.php?roadnumber=190+178+395+14"],
        ["데스밸리 공원 안 도로 상태", "https://www.nps.gov/deva/planyourvisit/conditions.htm"]] },
    { type: "photos", label: "사진", items: [
      { src: "images/p-crowley.webp", opt: "A", cap: "파더 크롤리 전망대", info: "https://www.nps.gov/places/father-crowley-vista-point-rainbow-canyon.htm", url: "https://commons.wikimedia.org/wiki/File:2013-09-20_17_27_07_Canyon_near_Father_Crowley_Point.JPG" },
      { src: "images/v-lonepine.webp", opt: "A", cap: "론파인", info: "https://en.wikipedia.org/wiki/Lone_Pine,_California", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/VC_LonePine_ST_RF_722224619_1280x640.jpg" },
      { src: "images/v-whitney.webp", opt: "A", cap: "휘트니산", info: "https://ko.wikipedia.org/wiki/%ED%9C%98%ED%8A%B8%EB%8B%88%EC%82%B0", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/2022-04/VC_Mt-Whitney-gty-512474594_RF_1280x640.jpg" },
      { src: "images/v-alabama.webp", opt: "A", cap: "앨라배마 힐스", info: "https://en.wikipedia.org/wiki/Alabama_Hills", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/VC_OldHollywood_Module4_LonePine_Stock_RF_504471446_1280x640.jpg" },
      { src: "images/p-panamint.webp", opt: "B", cap: "파나민트 밸리", info: "https://en.wikipedia.org/wiki/Panamint_Valley", url: "https://commons.wikimedia.org/wiki/File:Death_Valley_exit_SR190_view_Panamint_Butt_flash_flood_2013.jpg" },
      { src: "images/v-trona.webp", opt: "B", cap: "트로나 피너클스", info: "https://en.wikipedia.org/wiki/Trona_Pinnacles", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/discoveringdeathvalley_stop4_tronapinnacles_rf_1078271862.jpg" },
      { src: "images/p-ridgecrest.webp", opt: "B", cap: "리지크레스트", info: "https://en.wikipedia.org/wiki/Ridgecrest,_California", url: "https://commons.wikimedia.org/wiki/File:Ridgecrest_CA.jpg" },
      { src: "images/v-redrock.webp", cap: "레드록 캐니언 주립공원", info: "https://www.parks.ca.gov/?page_id=631", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/discoveringdeathvalley_stop3_redrockcanyonstatepark_rf_92996815resized.jpg" }
    ] }
  ],
  map: {
    bounds: { n: 36.74, s: 34.86, w: -118.46, e: -116.74 },
    offmap: { to: "la", text: "LA까지" },
    terrain: [
      { name: "시에라네바다", poly: [[36.80,-118.50],[36.80,-118.20],[36.45,-118.16],[36.10,-118.10],[35.75,-118.05],[35.45,-118.30],[35.25,-118.50]], tone: "mtn" },
      { name: "파나민트 산맥", poly: [[36.55,-117.20],[36.40,-117.10],[36.05,-117.05],[35.85,-117.10],[35.92,-117.18],[36.20,-117.17],[36.45,-117.22]], tone: "mtn" },
      { name: "데스밸리", poly: [[36.70,-117.05],[36.55,-116.92],[36.30,-116.82],[36.05,-116.76],[36.00,-116.86],[36.30,-116.92],[36.55,-117.00]], tone: "salt" },
      { name: "", poly: [[36.50,-117.98],[36.47,-117.90],[36.38,-117.88],[36.36,-117.95],[36.42,-118.00]], tone: "salt" }
    ],
    labels: [["모하비 사막", 35.30, -117.55]]
  }
};
