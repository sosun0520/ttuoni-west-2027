/* DAY 10 · 1/19 · 샌타모니카 부두 → 그리피스 천문대 */
TRIP.days.d19 = {
  id: "d19", no: 10, date: "2027-01-19", dow: "화요일", city: "LA", title: "샌타모니카 부두 → 그리피스 천문대",
  cover: { src: "images/v-griffith.webp", alt: "언덕 위 그리피스 천문대", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/2024-07/VC_Griffith-Observatory_gty-1265230030-RF_1280x640.jpg", info: "https://ko.wikipedia.org/wiki/%EA%B7%B8%EB%A6%AC%ED%94%BC%EC%8A%A4_%EC%B2%9C%EB%AC%B8%EB%8C%80" },
  rows: [
    { t: "08:30", title: "기상·조식", desc: "샌타모니카로 이동 · 차로 약 40분" },
    { t: "10:00", q: "목표", place: "santamonica", title: "샌타모니카 부두 도착", desc: "부두 위 주차장이나 바로 옆 해변 주차장에 세워요" },
    { t: "10:00–12:00", title: "해변·부두 산책", desc: "모래사장에서 놀고 부두 끝까지 걸어요 · 부두 입구의 루트 66 끝 표지판 앞에서 가족사진" },
    { t: "12:00–12:30", title: "관람차", desc: "퍼시픽 파크 관람차 · 겨울 평일은 보통 12:00에 열고, 1월 시간표는 아직 안 나왔어요 · 날씨가 나쁘면 쉬는 날도 있어요 · 키 107cm 이하는 어른과 함께 타요 · 3살 이하는 표가 필요 없어요", link: ["운영 시간", "https://pacpark.com/hours"] },
    { t: "12:30–13:00", title: "점심 · 부두 위", desc: "Pier Burger 또는 JAPADOG 중 대기 시간 보고 골라요 · 앉아서 먹으려면 Pier Burger" },
    { t: "13:00–14:15", title: "그리피스 천문대로 이동", desc: "가는 길에 테슬라 다이너에서 충전해요 · 13:25–13:50 충전 · 운전은 약 40분" },
    { t: "14:15", q: "목표", place: "griffith", title: "그리피스 천문대 도착", desc: "주차·전시관 이동" },
    { t: "14:30–15:15", title: "천문대 전시", desc: "푸코의 진자·운석" },
    { t: "15:20", q: "목표", title: "테슬라 코일 시연", desc: "무료 · 그날 시간표 확인" },
    { t: "15:30–16:50", title: "천문대 전시", desc: "구름상자·The Big Picture" },
    { t: "17:10–17:40", title: "일몰·LA 야경", desc: "테라스에서 일몰과 도시 불빛 관람" },
    { t: "17:40–18:30", title: "저녁", desc: "관내 카페 또는 간편식" },
    { t: "18:30–18:45", title: "관측 대상 확인", desc: "직원에게 달 관측 여부와 어린이 접안 가능 여부 문의" },
    { t: "18:45", title: "옥상 동쪽 돔 이동", desc: "자이스 망원경 대기" },
    { t: "19:00–19:45", title: "달 관측 목표", desc: "이날 달이 94% 차 있고 14:02에 떠서 저녁 내내 높이 있어요. 토성도 서쪽 하늘에 떠 있어 고리를 볼 수도 있어요. · 12인치 자이스 망원경 우선 · 관측 대상은 그날 직원이 정해요 · 사전 예약 없이 현장 줄서기" },
    { t: "19:45 이후", title: "야외 공개 망원경", desc: "대체 또는 추가 관측" },
    { t: "20:00 전후", title: "숙소 복귀", desc: "대기 시간에 따라 조정" }
  ],
  legs: [{ from: "santamonica", to: "griffith", mode: "운전", time: "약 1시간", basis: "13:00 출발 → 14:15 도착 목표 · 주차 여유 포함" }],
  dir: "https://www.google.com/maps/dir/?api=1&origin=Santa+Monica+Pier&destination=Griffith+Observatory+Los+Angeles&travelmode=driving",
  path: [[34.0086,-118.4986],[34.03,-118.47],[34.06,-118.40],[34.09,-118.36],[34.10,-118.33],[34.112,-118.315],[34.1184,-118.3004]],
  sections: [
    { type: "parking", label: "주차", lots: [{ g: "샌타모니카 부두", k: "가까운 곳", n: "Santa Monica Pier Deck", fee: "겨울 평일 1시간에 약 $3, 하루 최대 약 $15", d: "부두 위에 바로 세우는 주차장이에요. 자리가 적어서 일찍 차요", q: "Santa Monica Pier Deck, 200 Santa Monica Pier, Santa Monica, CA" }, { g: "샌타모니카 부두", n: "Beach Lot 1 North", fee: "겨울 평일 한 번 들어갈 때 약 $8", d: "부두 바로 북쪽 해변 주차장이에요. 부두 위가 차 있으면 여기에 세워요", q: "1550 Pacific Coast Hwy, Santa Monica, CA" }, { g: "샌타모니카 부두", n: "근처 무료 주차 없음", d: "해변과 부두 주변은 모두 유료예요", nolink: true }, { g: "그리피스 천문대", k: "가까운 곳", n: "그리피스 천문대 주차장", fee: "1시간에 약 $10 · 카드로만 결제돼요", d: "15:00–18:45 세우면 약 $40", q: "Griffith Observatory Parking, 2800 E Observatory Rd, Los Angeles, CA" }, { g: "그리피스 천문대", k: "무료", n: "그릭 시어터 주변 주차", fee: "무료", d: "여기 세우고 DASH 셔틀버스(어른 50센트, 온이 무료)를 타거나, 오르막을 최대 1.6km 걸어 올라가요", q: "Greek Theatre, 2700 N Vermont Ave, Los Angeles, CA" }] },
    { type: "meals", label: "식사", groups: [
      { tag: "점심", detail: "12:30–13:00 · 샌타모니카 부두", alt: [
        { name: "Pier Burger", photo: "images/food-pierburger.webp", alt: "Pier Burger 매장", rating: "4.3", ratingSrc: "원더로그", how: "매장 식사", meta: "샌타모니카 부두 · 330 Santa Monica Pier · 화요일 08:00–22:00", rec: "Pier Burger $8.50", kidsRec: "햄버거 $7.50, 핫도그 $6.75", menu: "https://www.pierburger.com/menu", map: "https://www.google.com/maps/dir/?api=1&destination=Pier+Burger+Santa+Monica+Pier" },
        { name: "JAPADOG", photo: "images/food-japadog.webp", alt: "샌타모니카 부두 JAPADOG", rating: "4.3", ratingSrc: "원더로그", how: "포장 주문", meta: "샌타모니카 부두 · 야외 노점 · 일본식 핫도그 · 화요일 11:00–19:00", rec: "테리마요", menu: "https://japadog.com/menu", map: "https://www.google.com/maps/dir/?api=1&destination=JAPADOG+Santa+Monica+Pier",
          order: "https://www.grubhub.com/restaurant/japadog-200-santa-monica-pier-santa-monica/2406019" }
      ], altLabel: "당일 선택 · 둘 중 하나 · 앉아서 먹으려면 Pier Burger" },
      { tag: "저녁", detail: "17:40–18:30 · 그리피스 천문대", items: [
        { name: "Café at the End of the Universe", photo: "images/food-griffithcafe.webp", alt: "그리피스 천문대 카페 테라스", rating: "3.2", ratingSrc: "트립어드바이저",
          meta: "그리피스 천문대 아래층 · 관내 카페", desc: ["테슬라 코일 시연을 본 뒤 천문대 안에서 앉아 쉬기 좋아요.", "하산 전에 간단히 먹고 싶을 때 메뉴판을 보고 골라요."],
          menu: "https://griffithobservatory.lacity.gov/wp-content/uploads/2023/09/Cafe_at_the_End_of_the_Universe_Menu_9.19.23.pdf", map: "https://www.google.com/maps/dir/?api=1&destination=Caf%C3%A9+at+the+End+of+the+Universe" }
      ] }
    ] },
    { type: "guide", label: "관람 안내", cards: [
      { n: "샌타모니카 부두", items: [
        ["볼거리", "바다 위로 길게 뻗은 나무 부두, 부두 위 놀이공원 퍼시픽 파크의 관람차, 미국을 가로지르는 옛 도로 루트 66이 끝나는 표지판"],
        ["아이와", "모래사장에서 모래놀이를 하고, 부두 끝에서 낚시하는 사람들과 바다를 구경해요. 운이 좋으면 바다사자나 펠리컨이 보여요."],
        ["사진", "루트 66 끝 표지판 앞, 해변에서 관람차가 보이게"] ] },
      { n: "그리피스 천문대", ko: ["그리피스 천문대", "https://ko.wikipedia.org/wiki/%EA%B7%B8%EB%A6%AC%ED%94%BC%EC%8A%A4_%EC%B2%9C%EB%AC%B8%EB%8C%80"], items: [
        ["볼거리", "지구가 도는 것을 보여 주는 푸코의 진자, 번개 치는 테슬라 코일, 벽 한 면을 채운 우주 사진 The Big Picture"],
        ["아이와", "진자가 둥글게 세워 둔 핀을 쓰러뜨리는 순간을 기다려 봐요. 테슬라 코일은 소리가 커서 온이 귀를 막아 주면 좋아요."],
        ["사진", "해 질 녘 옥상 테라스에서 할리우드 사인과 LA 시내 불빛"] ] }
    ] },
    { type: "map", label: "지도",
      original: { src: "images/d19-map-original.webp", alt: "샌타모니카 부두 → 그리피스 천문대" } },
    { type: "prep", label: "준비·주의", cards: [
      { n: "준비물", items: [
        ["저녁까지", "천문대에서 밤까지 머물러요. 두꺼운 겉옷과 아이들 간식을 챙겨요."],
        ["해변", "모래놀이 뒤에 털어 낼 물티슈와 수건, 아이들 여벌 옷을 챙겨요. 1월 바다는 차가워서 물에 들어가기는 어려워요."] ] },
      { n: "주의", items: [
        ["천문대 주차", "오후에는 주차장이 금방 차요. 늦으면 아래쪽 길가에 세우고 걸어 올라가요."] ] } ], text: [],
      links: [["퍼시픽 파크 운영 시간", "https://pacpark.com/hours"], ["테슬라 코일 시연", "https://griffithobservatory.lacity.gov/exhibits/wilder-hall-of-the-eye/tesla-coil/"], ["자이스 망원경", "https://griffithobservatory.lacity.gov/exhibits/telescopes/zeiss-telescopes/"]] },
    { type: "cost", label: "예상 비용", text: ["샌타모니카 주차 약 $8–15, 관람차 표 별도. 그리피스 일반 전시·테슬라 코일·망원경 무료. 그리피스 주차·식비 별도."] },
    { type: "photos", label: "사진", items: [
      { src: "images/v-griffith.webp", cap: "그리피스 천문대", info: "https://ko.wikipedia.org/wiki/%EA%B7%B8%EB%A6%AC%ED%94%BC%EC%8A%A4_%EC%B2%9C%EB%AC%B8%EB%8C%80", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/2024-07/VC_Griffith-Observatory_gty-1265230030-RF_1280x640.jpg" },
      { src: "images/v-griffithdusk.webp", cap: "해 질 녘 그리피스 천문대", info: "https://ko.wikipedia.org/wiki/%EA%B7%B8%EB%A6%AC%ED%94%BC%EC%8A%A4_%EC%B2%9C%EB%AC%B8%EB%8C%80", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/VCW_D_LACity_T9_Pedro%20Szekely_5895986083_b3f08af4aa_o_1280x642_0.jpg" },
      { src: "images/p-hollywood.webp", cap: "할리우드 사인", info: "https://en.wikipedia.org/wiki/Hollywood_Sign", url: "https://commons.wikimedia.org/wiki/File:Hollywood_Sign_from_Griffith_Observatory.jpg" },
      { src: "images/p-lanight.webp", cap: "그리피스에서 본 LA 야경", info: "https://ko.wikipedia.org/wiki/%EA%B7%B8%EB%A6%AC%ED%94%BC%EC%8A%A4_%EC%B2%9C%EB%AC%B8%EB%8C%80", url: "https://commons.wikimedia.org/wiki/File:Downtown_Los_Angeles_from_the_Griffith_Observatory_(5435554460).jpg" }
    ] }
  ],
  map: {
    bounds: { n: 34.175, s: 33.975, w: -118.56, e: -118.27 },
    terrain: [ { name: "", poly: [[34.145,-118.50],[34.135,-118.40],[34.128,-118.33],[34.135,-118.29],[34.112,-118.285],[34.098,-118.36],[34.092,-118.45],[34.10,-118.50]], tone: "mtn" } ],
    labels: [["샌타모니카 산맥", 34.118, -118.43], ["샌퍼낸도 밸리", 34.165, -118.40]]
  }
};
