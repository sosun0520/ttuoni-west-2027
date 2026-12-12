/* DAY 10 · 1/19 · 게티 센터 → 그리피스 천문대 */
TRIP.days.d19 = {
  id: "d19", no: 10, date: "2027-01-19", dow: "화요일", city: "LA", title: "게티 센터 → 그리피스 천문대",
  cover: { src: "images/v-griffith.webp", alt: "언덕 위 그리피스 천문대", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/2024-07/VC_Griffith-Observatory_gty-1265230030-RF_1280x640.jpg", info: "https://ko.wikipedia.org/wiki/%EA%B7%B8%EB%A6%AC%ED%94%BC%EC%8A%A4_%EC%B2%9C%EB%AC%B8%EB%8C%80" },
  rows: [
    { t: "08:30", title: "기상·조식", desc: "게티 센터로 이동" },
    { t: "09:45", q: "목표", place: "getty", title: "게티 센터 도착", desc: "주차·입장 준비", booking: "getty" },
    { t: "10:00–10:20", title: "게티 트램", desc: "무료 공기부상 열차로 미술관 이동" },
    { t: "10:20–11:10", title: "미술관", desc: "대표 작품·어린이 Art Detective Cards 미션 · 카드는 입구 홀에서 무료로 받아요", mission: "getty" },
    { t: "11:10–12:00", title: "정원·건축·전망", desc: "가족사진" },
    { t: "12:00–12:40", title: "점심", desc: "게티 센터 카페" },
    { t: "12:40–13:00", title: "트램·출차", desc: "트램으로 주차장 복귀" },
    { t: "13:00 이후", title: "그리피스 천문대로 직행", desc: "이동·주차·입장 여유 시간" },
    { t: "15:00", q: "목표", place: "griffith", title: "그리피스 천문대 도착", desc: "주차·전시관 이동" },
    { t: "15:20", q: "목표", title: "테슬라 코일 시연", desc: "무료 · 그날 시간표 확인" },
    { t: "15:30–16:50", title: "천문대 전시", desc: "푸코의 진자·운석·구름상자·The Big Picture" },
    { t: "17:10–17:40", title: "일몰·LA 야경", desc: "테라스에서 일몰과 도시 불빛 관람" },
    { t: "17:40–18:30", title: "저녁", desc: "관내 카페 또는 간편식" },
    { t: "18:30–18:45", title: "관측 대상 확인", desc: "직원에게 달 관측 여부와 어린이 접안 가능 여부 문의" },
    { t: "18:45", title: "옥상 동쪽 돔 이동", desc: "자이스 망원경 대기" },
    { t: "19:00–19:45", title: "달 관측 목표", desc: "이날 달이 94% 차 있고 14:02에 떠서 저녁 내내 높이 있어요. 토성도 서쪽 하늘에 떠 있어 고리를 볼 수도 있어요. · 12인치 자이스 망원경 우선 · 관측 대상은 그날 직원이 정해요 · 사전 예약 없이 현장 줄서기" },
    { t: "19:45 이후", title: "야외 공개 망원경", desc: "대체 또는 추가 관측" },
    { t: "20:00 전후", title: "숙소 복귀", desc: "대기 시간에 따라 조정" }
  ],
  legs: [{ from: "getty", to: "griffith", mode: "운전", time: "여유 포함 약 2시간", basis: "13:00 출차 → 15:00 도착 목표" }],
  dir: "https://www.google.com/maps/dir/?api=1&origin=Getty+Center+Parking+Los+Angeles&destination=Griffith+Observatory+Los+Angeles&travelmode=driving",
  path: [[34.0780,-118.4741],[34.09,-118.475],[34.125,-118.475],[34.155,-118.468],[34.150,-118.42],[34.142,-118.37],[34.13,-118.345],[34.12,-118.33],[34.112,-118.315],[34.1184,-118.3004]],
  sections: [
    { type: "parking", label: "주차", lots: [{ g: "게티 센터", k: "가까운 곳", n: "게티 센터 주차장", fee: "$25 (오후 3시 이후 도착하면 $15)", d: "차를 세우고 트램을 타고 올라가요", q: "Getty Center Parking, 1200 Getty Center Dr, Los Angeles, CA" }, { g: "게티 센터", n: "근처 무료 주차 없음", d: "주변 주택가는 주차가 막혀 있어요", nolink: true }, { g: "그리피스 천문대", k: "가까운 곳", n: "그리피스 천문대 주차장", fee: "1시간에 약 $10 · 카드로만 결제돼요", d: "15:00–18:45 세우면 약 $40", q: "Griffith Observatory Parking, 2800 E Observatory Rd, Los Angeles, CA" }, { g: "그리피스 천문대", k: "무료", n: "그릭 시어터 주변 주차", fee: "무료", d: "여기 세우고 DASH 셔틀버스(어른 50센트, 온이 무료)를 타거나, 오르막을 최대 1.6km 걸어 올라가요", q: "Greek Theatre, 2700 N Vermont Ave, Los Angeles, CA" }] },
    { type: "meals", label: "식사", groups: [
      { tag: "점심", detail: "12:00–12:40 · 게티 센터", items: [
        { name: "The Cafe", rating: "4.0", ratingSrc: "트립어드바이저", meta: "게티 센터 플라자 아래층 · 셀프서비스 · 화요일 11:00–15:00", desc: ["버거·감자튀김, 샌드위치·파니니, 샐러드, 아시안 면·볶음"], menu: "https://www.getty.edu/visit/center/food-and-drink", map: "https://www.google.com/maps/dir/?api=1&destination=Getty+Center+Parking%2C+1200+Getty+Center+Dr%2C+Los+Angeles%2C+CA" }
      ] },
      { tag: "저녁", detail: "17:40–18:30 · 그리피스 천문대", items: [
        { name: "Café at the End of the Universe", photo: "images/food-griffithcafe.webp", alt: "그리피스 천문대 카페 테라스", rating: "3.2", ratingSrc: "트립어드바이저",
          meta: "그리피스 천문대 아래층 · 관내 카페", desc: ["테슬라 코일 시연을 본 뒤 천문대 안에서 앉아 쉬기 좋아요.", "하산 전에 간단히 먹고 싶을 때 메뉴판을 보고 골라요."],
          menu: "https://griffithobservatory.lacity.gov/wp-content/uploads/2023/09/Cafe_at_the_End_of_the_Universe_Menu_9.19.23.pdf", map: "https://www.google.com/maps/dir/?api=1&destination=Caf%C3%A9+at+the+End+of+the+Universe" }
      ] }
    ] },
    { type: "guide", label: "관람 안내", cards: [
      { n: "게티 센터", ko: ["게티 센터", "https://ko.wikipedia.org/wiki/%EA%B2%8C%ED%8B%B0_%EC%84%BC%ED%84%B0"], items: [
        ["볼거리", "반 고흐 〈붓꽃〉, 정원 가운데 물 위의 진달래 미로, 남쪽 끝 선인장 정원에서 보는 LA 시내"],
        ["아이와", "Art Detective 카드에 나온 작품을 찾으면 하나씩 표시해요. 트램은 맨 앞 칸에 타면 경치가 잘 보여요."],
        ["사진", "하얀 돌 건물과 정원 계단 앞에서 가족사진"] ] },
      { n: "그리피스 천문대", ko: ["그리피스 천문대", "https://ko.wikipedia.org/wiki/%EA%B7%B8%EB%A6%AC%ED%94%BC%EC%8A%A4_%EC%B2%9C%EB%AC%B8%EB%8C%80"], items: [
        ["볼거리", "지구가 도는 것을 보여 주는 푸코의 진자, 번개 치는 테슬라 코일, 벽 한 면을 채운 우주 사진 The Big Picture"],
        ["아이와", "진자가 둥글게 세워 둔 핀을 쓰러뜨리는 순간을 기다려 봐요. 테슬라 코일은 소리가 커서 온이 귀를 막아 주면 좋아요."],
        ["사진", "해 질 녘 옥상 테라스에서 할리우드 사인과 LA 시내 불빛"] ] }
    ] },
    { type: "map", label: "지도",
      original: { src: "images/d19-map-original.webp", alt: "게티 센터 → 그리피스 천문대 직행" } },
    { type: "prep", label: "준비·주의", cards: [
      { n: "준비물", items: [
        ["저녁까지", "천문대에서 밤까지 머물러요. 두꺼운 겉옷과 아이들 간식을 챙겨요."],
        ["게티", "미술관 안 사진은 플래시만 끄면 찍을 수 있어요."] ] },
      { n: "주의", items: [
        ["천문대 주차", "오후에는 주차장이 금방 차요. 늦으면 아래쪽 길가에 세우고 걸어 올라가요."] ] } ], text: [],
      links: [["게티 관람·예약", "https://www.getty.edu/visit/center/"], ["테슬라 코일 시연", "https://griffithobservatory.lacity.gov/exhibits/wilder-hall-of-the-eye/tesla-coil/"], ["자이스 망원경", "https://griffithobservatory.lacity.gov/exhibits/telescopes/zeiss-telescopes/"]] },
    { type: "cost", label: "예상 비용", text: ["게티 4인 입장·트램 무료, 주차 $25 예상. 그리피스 일반 전시·테슬라 코일·망원경 무료. 그리피스 주차·식비 별도."] },
    { type: "photos", label: "사진", items: [
      { src: "images/d19-tram.webp", cap: "게티 센터 트램", info: "https://ko.wikipedia.org/wiki/%EA%B2%8C%ED%8B%B0_%EC%84%BC%ED%84%B0" },
      { src: "images/v-getty.webp", cap: "게티 센터 테라스", info: "https://ko.wikipedia.org/wiki/%EA%B2%8C%ED%8B%B0_%EC%84%BC%ED%84%B0", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/vc_spotlightthegettycenter_module3_dining_st_ed_336728354_1280x640.jpg" },
      { src: "images/v-gettyaerial.webp", cap: "게티 센터", info: "https://ko.wikipedia.org/wiki/%EA%B2%8C%ED%8B%B0_%EC%84%BC%ED%84%B0", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/2024-04/VC_Free-LA_Hero_Getty-Center_SUPPLIED_1280x640.jpg" },
      { src: "images/p-gettygarden.webp", cap: "게티 센터 중앙 정원", info: "https://ko.wikipedia.org/wiki/%EA%B2%8C%ED%8B%B0_%EC%84%BC%ED%84%B0", url: "https://commons.wikimedia.org/wiki/File:Flickr_-_brewbooks_-_The_Central_Garden,_Getty_Center_(2).jpg" },
      { src: "images/v-griffith.webp", cap: "그리피스 천문대", info: "https://ko.wikipedia.org/wiki/%EA%B7%B8%EB%A6%AC%ED%94%BC%EC%8A%A4_%EC%B2%9C%EB%AC%B8%EB%8C%80", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/2024-07/VC_Griffith-Observatory_gty-1265230030-RF_1280x640.jpg" },
      { src: "images/v-griffithdusk.webp", cap: "해 질 녘 그리피스 천문대", info: "https://ko.wikipedia.org/wiki/%EA%B7%B8%EB%A6%AC%ED%94%BC%EC%8A%A4_%EC%B2%9C%EB%AC%B8%EB%8C%80", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/VCW_D_LACity_T9_Pedro%20Szekely_5895986083_b3f08af4aa_o_1280x642_0.jpg" },
      { src: "images/p-hollywood.webp", cap: "할리우드 사인", info: "https://en.wikipedia.org/wiki/Hollywood_Sign", url: "https://commons.wikimedia.org/wiki/File:Hollywood_Sign_from_Griffith_Observatory.jpg" },
      { src: "images/p-lanight.webp", cap: "그리피스에서 본 LA 야경", info: "https://ko.wikipedia.org/wiki/%EA%B7%B8%EB%A6%AC%ED%94%BC%EC%8A%A4_%EC%B2%9C%EB%AC%B8%EB%8C%80", url: "https://commons.wikimedia.org/wiki/File:Downtown_Los_Angeles_from_the_Griffith_Observatory_(5435554460).jpg" }
    ] }
  ],
  map: {
    bounds: { n: 34.175, s: 34.055, w: -118.50, e: -118.27 },
    terrain: [ { name: "", poly: [[34.145,-118.50],[34.135,-118.40],[34.128,-118.33],[34.135,-118.29],[34.112,-118.285],[34.098,-118.36],[34.092,-118.45],[34.10,-118.50]], tone: "mtn" } ],
    labels: [["샌타모니카 산맥", 34.118, -118.43], ["샌퍼낸도 밸리", 34.165, -118.40]]
  }
};
