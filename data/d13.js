/* DAY 04 · 1/13 · 베이커즈필드 → 캘리코 → 라스베이거스 */
TRIP.days.d13 = {
  id: "d13", no: 4, date: "2027-01-13", dow: "수요일", city: "라스베이거스", title: "베이커즈필드 → 캘리코 → 라스베이거스",
  cover: { src: "images/v-strip.webp", alt: "해 질 녘 라스베이거스 스트립", url: "https://travelnevada.com/wp-content/uploads/2019/07/las-vegas-attractions.jpg", info: "https://ko.wikipedia.org/wiki/%EB%9D%BC%EC%8A%A4%EB%B2%A0%EC%9D%B4%EA%B1%B0%EC%8A%A4_%EC%8A%A4%ED%8A%B8%EB%A6%BD" },
  rows: [
    { t: "07:30", title: "기상·조식", desc: "짐 정리와 체크아웃" },
    { t: "08:10", place: "bakersfield", act: "출발", desc: "CA-58 동쪽 방향" },
    { t: "08:55–09:15", place: "tehachapi", desc: "전망대에서 선로가 한 바퀴 감아 도는 모습 보고 사진 · 기차는 09:15까지만 기다려요. 넘기면 라스베이거스 17:10 도착이 어려워요. · 화물열차라 시간표는 없어요." },
    { t: "11:20–11:50", title: "바스토 · 충전", desc: "캘리코 가기 전에 충전해요 · 화장실·간식" },
    { t: "12:10–13:20", place: "calico", title: "캘리코 관광·점심", desc: "메인 거리와 Calico House Restaurant · 테하차피 루프에서 차로 약 2시간 20분 · 늦어지면 바스토에서 점심만 먹고 라스베이거스로" },
    { t: "14:30–14:55", place: "baker", title: "베이커 · 세계에서 가장 큰 온도계", desc: "I-15 바로 옆 · 높이 134피트 온도계 앞에서 가족사진 · 걸어서 2–3분 거리의 외계인 가게(Alien Fresh Jerky)에서 화장실·간식" },
    { t: "16:25–16:35", place: "sevenmagic", desc: "10분 사진 정차 · 해 지기 직전이라 빛이 따뜻해요 · 네바다 미술관 답장(12/11): 1/13까지 지금 자리에 그대로 있어요", fixed: true },
    { t: "17:10–17:35", place: "fashionshow", title: "패션쇼 몰 주차·촬영 지점으로 걷기", desc: "라스베이거스 도착 목표. 북쪽·남쪽 주차 건물에 무료로 세우고 Spring Mountain Rd에서 Sands Ave로 이어서 걸어요 · 약 1.5km, 20–25분" },
    { t: "17:35–18:10", title: "스피어 외관 야경·가족사진", desc: "해가 16:47에 져서 17:30이면 완전히 어두워 외벽 영상이 가장 선명해요. · Sands Ave × Koval Ln 인근의 열린 보도에서 외벽 LED를 보고 가족사진 촬영. 도착이 늦거나 아이들이 피곤하면 관람 시간을 줄여요. · 외벽 영상은 고정 시간표가 없어 당일 영상·보행로 통제 확인 · 예약 없이 관람" },
    { t: "18:10–18:35", title: "패션쇼 몰 주차장으로 돌아가기", desc: "Sands Ave를 따라 걸어서 돌아가요 · 약 20–25분" },
    { t: "18:35–18:50", place: "fashionshow", act: "출발", desc: "차로 무봉리 순댓국까지 약 15분 · 무료 주차 시간(21:00) 전에 나가요" },
    { t: "18:50–19:35", place: "moobongri", title: "저녁 · 무봉리 순댓국", desc: "순댓국, 갈비탕 · 아이들은 갈비탕" },
    { t: "19:45–20:15", title: "라스베이거스 · 충전", desc: "저녁 먹고 숙소 가는 길에 들러요 · 식당에서 차로 약 10분" },
    { t: "20:25 이후", place: "bellagio", title: "숙소 이동·체크인", desc: "차로 벨라지오까지 약 15분 · 숙소 주차장에 주차", stay: "bel" }
  ],
  legs: [
    { from: "bakersfield", to: "tehachapi", mode: "운전", time: "약 44분" },
    { from: "tehachapi", to: "calico", mode: "운전", time: "약 2시간 20분", basis: "09:15 출발 → 바스토 충전 30분 → 12:10" },
    { from: "calico", to: "baker", mode: "운전", time: "약 1시간 10분", basis: "13:20 → 14:30" },
    { from: "baker", to: "sevenmagic", mode: "운전", time: "약 1시간 30분" },
    { from: "sevenmagic", to: "fashionshow", mode: "운전", time: "약 35분" },
    { from: "fashionshow", to: "moobongri", mode: "운전", time: "약 15분", basis: "18:35 → 18:50" },
    { from: "moobongri", to: "bellagio", mode: "운전", time: "약 15분", basis: "19:35 → 충전 30분 → 20:25" }
  ],
  dir: "https://www.google.com/maps/dir/?api=1&origin=Bakersfield+CA&destination=Bellagio+Las+Vegas&travelmode=driving&waypoints=Tehachapi+Loop%7CCalico+Ghost+Town%7CAlien+Fresh+Jerky+Baker%7CSeven+Magic+Mountains%7CFashion+Show+Las+Vegas+North+Parking+Garage%7CMoobongri+Soondae+3385+S+Decatur+Blvd+Las+Vegas",
  facts: [["라스베이거스 도착", "17:10 목표"]],
  path: [[35.3733,-119.0187],[35.30,-118.85],[35.22,-118.65],[35.2009,-118.5380],[35.13,-118.45],[35.05,-118.17],[34.98,-117.80],[34.90,-117.40],[34.90,-117.02],[34.9486,-116.8647],[34.90,-116.80],[35.03,-116.55],[35.2656,-116.0744],[35.42,-115.75],[35.61,-115.39],[35.78,-115.32],[35.8385,-115.2715],[35.98,-115.19],[36.124,-115.168],[36.128,-115.19],[36.1310,-115.2085],[36.12,-115.19],[36.1126,-115.1767]],
  sections: [
    { type: "parking", label: "주차", lots: [{ g: "캘리코", k: "가까운 곳 · 무료", n: "캘리코 입구 주차장", fee: "주차비 없음 · 입장료 어른 $8, 서빈 $5, 온이 무료", q: "Calico Ghost Town, 36600 Ghost Town Rd, Yermo, CA" }, { g: "스피어 야경 · 저녁", k: "가까운 곳 · 무료", n: "패션쇼 몰 북쪽·남쪽 주차 건물", fee: "무료 · 21:00 이후와 행사가 있는 날은 유료", d: "Mel Torme Way나 Sammy Davis Jr Dr 쪽 입구로 들어가요", q: "Fashion Show Las Vegas North Parking Garage, Las Vegas, NV" }, { g: "숙소", k: "가까운 곳", n: "벨라지오 셀프 주차장", fee: "숙박객은 하루 $20", d: "체크인하고 세워요", q: "Bellagio Self Parking, Las Vegas, NV" }], text: ["주차 후 Las Vegas Blvd 쪽으로 나와 Spring Mountain Rd 보도를 따라 동쪽으로 걸으면 Sands Ave로 이어지고, Koval Ln 교차로까지 가요. 공사나 통제가 있으면 열린 보도로 돌아가요."] },
    { type: "meals", label: "식사", groups: [
      { tag: "점심", detail: "12:10–13:20 · 캘리코", label: "확정", items: [
        { name: "Calico House Restaurant", photo: "images/food-calicohouse.webp", alt: "Calico House Restaurant 외관", rating: "3.8", ratingSrc: "트립어드바이저",
          meta: "캘리코 유령마을 내부 · 미국식 가정식", desc: ["은광을 본 뒤 차를 다시 타지 않고 마을 안에서 식사하기 좋아요.", "아이와 함께 앉을 자리가 필요하면 입장할 때 하이체어가 있는지 물어보세요."],
          menu: "https://calicohouserestaurant.com/menu-2", map: "https://www.google.com/maps/dir/?api=1&destination=Calico+House+Restaurant" }
      ] },
      { tag: "저녁", detail: "18:50–19:35 · 차이나타운", label: "확정", items: [
        { name: "무봉리 순댓국 (Moobongri Soondae)", photo: "images/food-moobongri.webp", alt: "무봉리 순댓국 갈비탕", rating: "4.5", ratingSrc: "옐프",
          meta: "라스베이거스 차이나타운 · 3385 S Decatur Blvd · 한식 순댓국 · 매일 10:00–22:40", desc: ["순댓국과 갈비탕 같은 뜨끈한 국밥집이에요.", "배달앱 가격 갈비탕 $31.75, 순댓국 $24.15 (매장 가격은 다를 수 있어요)"],
          how: "매장 식사", rec: "순댓국, 갈비탕", kidsRec: "갈비탕",
          order: "https://www.doordash.com/store/24410306/",
          menu: "https://www.yelp.com/menu/moobongri-soondae-las-vegas", map: "https://www.google.com/maps/dir/?api=1&destination=Moobongri+Soondae+3385+S+Decatur+Blvd+Las+Vegas+NV" }
      ] }
    ] },
    { type: "map", label: "지도",
      links: [["주차장 → 촬영 지점 도보", "https://www.google.com/maps/dir/?api=1&origin=Fashion+Show+Las+Vegas%2C+NV&destination=Sands+Ave+%26+Koval+Ln%2C+Las+Vegas%2C+NV&travelmode=walking"], ["스피어 외벽 실시간 영상", "https://www.thesphere.com/xo-stream"]],
      original: { src: "images/d13-map-original.webp", alt: "베이커즈필드 → 테하차피 루프 → 캘리코 → 베이커 → 세븐 매직 마운틴스 → 라스베이거스" } },
    { type: "guide", label: "관람 안내", cards: [
      { n: "테하차피 루프", items: [
        ["볼거리", "긴 화물열차가 산을 한 바퀴 감아 오르면서 자기 기차 위를 지나가요. 세계에서 손꼽히는 기찻길 명소예요."],
        ["아이와", "기차 칸 수를 같이 세어 봐요. 100칸이 넘는 기차도 있어요."] ] },
      { n: "캘리코", ko: ["캘리코", "https://ko.wikipedia.org/wiki/%EC%BA%98%EB%A6%AC%EC%BD%94_%28%EC%BA%98%EB%A6%AC%ED%8F%AC%EB%8B%88%EC%95%84%EC%A3%BC%29"], items: [
        ["볼거리", "1880년대에 은을 캐던 광산 마을을 되살린 곳이에요. 나무 보도와 옛 가게가 늘어선 서부 영화 같은 거리예요."],
        ["아이와", "광산 굴과 옛날 학교, 보안관 사무실을 찾아봐요."] ] },
      { n: "베이커 대형 온도계", items: [
        ["볼거리", "높이 134피트(약 41m)로 세계에서 가장 큰 온도계예요. 근처 데스밸리에서 잰 세계 최고 기온 134°F(약 57°C)를 기념해 이 높이로 만들었어요."],
        ["아이와", "온도계가 켜져 있으면 오늘 기온을 읽어 보고, 데스밸리 최고 기온과 비교해 봐요."] ] },
      { n: "세븐 매직 마운틴스", items: [
        ["볼거리", "커다란 바위를 쌓아 만든 탑 7개를 형광색으로 칠한 예술 작품이에요. 높이가 9–11m쯤 돼요."],
        ["아이와", "탑마다 몇 개의 바위로 쌓였는지 세어 봐요."],
        ["앞으로", "원래 잠깐 전시하려던 작품이라 옮길지 계속 논의 중이에요. 네바다 미술관이 1/13까지는 지금 자리에 그대로 있다고 답했어요."] ] },
      { n: "스피어", items: [
        ["볼거리", "세계에서 가장 큰 공 모양 건물이에요. 겉면 전체가 화면이라 눈알, 지구, 달 같은 그림이 바뀌어요."],
        ["아이와", "다음엔 어떤 그림이 나올지 맞혀 봐요."] ] }
    ] },
    { type: "prep", label: "준비·주의", cards: [
      { n: "준비물", items: [
        ["사막 운전", "물을 넉넉히 싣고 선글라스를 챙겨요."],
        ["밤 산책", "스피어까지 왕복 3km쯤 걸어요. 1월 라스베이거스 밤은 영하 가까이 내려가서 두꺼운 겉옷과 유모차가 필요해요."] ] },
      { n: "주의", items: [
        ["충전", "베이커즈필드에서 95% 이상으로 출발해요. 모하비를 지날 때 50% 아래면 거기서 10분 먼저 채워요."],
        ["세븐 매직 마운틴스", "작품 바위에 오르거나 매달리면 안 돼요."] ] } ], text: [],
      roads: { routes: [{ hw: ["CA-58", "I-15"] }] },
      links: [["도로 상태 · CA-58·I-15", "https://roads.dot.ca.gov/roadscell.php?roadnumber=58+15"]] },
    { type: "photos", label: "사진", items: [
      { src: "images/p-tehachapi.webp", cap: "테하차피 루프", info: "https://en.wikipedia.org/wiki/Tehachapi_Loop", url: "https://commons.wikimedia.org/wiki/File:Tehachapi_Loop_(318837808).jpg" },
      { src: "images/p-calico.webp", cap: "캘리코 고스트타운", info: "https://ko.wikipedia.org/wiki/%EC%BA%98%EB%A6%AC%EC%BD%94_%28%EC%BA%98%EB%A6%AC%ED%8F%AC%EB%8B%88%EC%95%84%EC%A3%BC%29", url: "https://commons.wikimedia.org/wiki/File:Calico_Ghost_Town2016_(5).JPG" },
      { src: "images/p-baker.webp", cap: "베이커 대형 온도계", info: "https://en.wikipedia.org/wiki/Baker,_California", url: "https://commons.wikimedia.org/wiki/File:Baker_CA_-_World%27s_Tallest_Thermometer.jpg" },
      { src: "images/d13-alien.webp", cap: "베이커 · Alien Fresh Jerky", info: "https://alienfreshjerky.com/" },
      { src: "images/v-7magic.webp", cap: "세븐 매직 마운틴스", info: "https://en.wikipedia.org/wiki/Seven_Magic_Mountains", url: "https://sevenmagicmountains.com/wp-content/uploads/2015/12/7MM-3-web.jpg" },
      { src: "images/d13-sphere.webp", cap: "스피어 외관 야경", info: "https://www.thesphere.com/xo-stream" },
      { src: "images/v-strip.webp", cap: "라스베이거스 스트립", info: "https://ko.wikipedia.org/wiki/%EB%9D%BC%EC%8A%A4%EB%B2%A0%EC%9D%B4%EA%B1%B0%EC%8A%A4_%EC%8A%A4%ED%8A%B8%EB%A6%BD", url: "https://travelnevada.com/wp-content/uploads/2019/07/las-vegas-attractions.jpg" }
    ] }
  ],
  map: {
    bounds: { n: 36.40, s: 34.62, w: -119.65, e: -114.75 },
    terrain: [
      { name: "", poly: [[35.45,-118.95],[35.35,-118.60],[35.10,-118.40],[34.90,-118.55],[35.05,-118.85],[35.25,-119.00]], tone: "mtn" }
    ],
    labels: [["모하비 사막", 35.35, -117.30]],
    north: "bl",
    side: { bakersfield: "n", tehachapi: "s", calico: "s", baker: "w", sevenmagic: "w", fashionshow: "w", moobongri: "w" }
  }
};
