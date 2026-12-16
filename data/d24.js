/* DAY 15 · 1/24 · 해양역사공원 → 익스플로라토리움 → 금문교 크루즈 → 피어 39 */
TRIP.days.d24 = {
  id: "d24", no: 15, date: "2027-01-24", dow: "일요일", city: "샌프란시스코", title: "해양역사공원 → 익스플로라토리움 → 금문교 크루즈 → 피어 39",
  passes: [TRIP.c3pass],
  cover: { src: "images/v-ggb.webp", alt: "금문교", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/SF_GGB_TS_1280x642_sized.jpg", info: "https://en.wikipedia.org/wiki/Golden_Gate_Bridge" },
  rows: [
    { t: "08:15–09:00", title: "기상·조식", desc: "귀국 짐은 숙소에 두기" },
    { t: "09:00", q: "목표", place: "burlingame", title: "벌링게임 출발", desc: "샌프란시스코 워터프런트까지 운전" },
    { t: "09:40–10:15", q: "예상", place: "wfgarage", title: "워터프런트 주차장 주차", desc: "Waterfront Plaza Garage에 주차하고 499 Jefferson St 방문자센터까지 걸어서 약 20분" },
    { t: "10:15–11:15", q: "목표", place: "maritimevc", title: "해양역사공원 방문자센터", desc: "도착 즉시 서빈이 활동지·현장 대체 과제 확인. 완료 후 레인저에게 제출·선서·배지 요청", mission: "safr", booking: "maritime" },
    { t: "11:15–12:00", title: "익스플로라토리움으로 이동", desc: "Pier 15까지 도보 · 정오 일반 입장" },
    { t: "12:00–12:45", place: "explora", title: "익스플로라토리움", desc: "Pier 15 입장 · 예약 QR을 입구에서 보여 줘요 · Colored Shadows와 거울·착시 우선", booking: "explora" },
    { t: "12:45–13:05", title: "점심", desc: "박물관 안 The Tinkering Table에서 간단히 · 오래 앉아 있지 않고 바로 체험으로 돌아가요" },
    { t: "13:05–14:30", title: "추가 과학 체험", desc: "Tinkering Studio 만들기·공학 우선. 여유 시 Living Systems 현미경 관찰" },
    { t: "14:30–15:00", title: "탑승장 이동", desc: "Pier 15 → 피어 39 서쪽 마리나 블루앤골드 탑승장(Gate 3·4)까지 걸어서 25–30분 · 15:00까지 도착해서 줄 서기", link: ["탑승장 길찾기", "https://www.google.com/maps/search/?api=1&query=Blue+%26+Gold+Fleet+Pier+39+San+Francisco"] },
    { t: "15:30–16:30", q: "목표", place: "pier39", title: "금문교 크루즈", desc: "블루앤골드 플리트 베이 크루즈 · Pier 39 출발, 약 60분 · 금문교 아래 통과, 알카트라즈섬 외관 관람", booking: "cruise" },
    { t: "16:30–17:30", title: "피어 39 바다사자·노을", desc: "배에서 내려 K Dock으로 바로 걸어가요 · 해 지는 시간 약 17:25 · 아이들 컨디션에 따라 쉬어 가요." },
    { t: "17:30–18:30", title: "해산물 저녁", desc: "1월은 던지니스 크랩 제철이라 저녁은 게 요리로 먹어 봐요. Fog Harbor 또는 Crab House. Scoma’s는 Pier 47 왕복 도보 여유가 있을 때" },
    { t: "18:30–18:45", place: "wfgarage", title: "주차장으로 걸어가 출차", desc: "피어 39에서 워터프런트 주차장까지 걸어서 약 10분" },
    { t: "19:15–19:30", q: "예상", place: "burlingame", title: "벌링게임 복귀", desc: "숙소 도착" },
    { t: "20:00", title: "귀국 준비", desc: "캐리어 정리·여권·항공권·렌터카 유류 반납 조건 확인" }
  ],
  sections: [
    { type: "parking", label: "주차", lots: [{ g: "피어 39 · 해양역사공원", k: "가까운 곳", n: "PIER 39 Garage", fee: "1시간에 $10 · 일요일 하루 최대 $60", d: "24시간 열어요", q: "PIER 39 Garage, 172 Beach St, San Francisco, CA" }, { g: "피어 39 · 해양역사공원", k: "더 싼 곳", n: "Waterfront Plaza Garage", fee: "주말 12시간까지 $20.99", d: "주말 08:00–19:00", q: "Waterfront Plaza Garage, 80 Francisco St, San Francisco, CA" }, { g: "피어 39 · 해양역사공원", n: "근처 무료 주차 없음", d: "주변 거리는 미터 칸이에요", nolink: true }], text: ["한 번 주차한 뒤 걸어요. 저녁이 길어질 때는 PIER 39 Garage가 여유로워요."] },
    { type: "meals", label: "식사", groups: [
      { tag: "점심", detail: "12:45–13:05 · 익스플로라토리움", items: [
        { name: "The Tinkering Table Restaurant", photo: "images/food-tinkering.webp", alt: "The Tinkering Table 메뉴", meta: "익스플로라토리움 안 · Pier 15 · 일요일 11:00–15:00 · 바다 전망", desc: ["골라 담는 볼, 멜트 샌드위치, 랩, 디저트"], menu: "https://www.exploratorium.edu/visit/restaurant-cafe", map: "https://www.google.com/maps/dir/?api=1&destination=Exploratorium+Pier+15+San+Francisco" }
      ] },
      { tag: "저녁", detail: "17:30 · 후보 3곳", items: [
        { name: "Fog Harbor Fish House", photo: "images/food-fogharbor.webp", alt: "Fog Harbor Fish House", rating: "4.4", ratingSrc: "옐프", meta: "피어 39 · 해산물 · 항구 전망",
          desc: ["사워도우 빵 그릇에 담긴 클램 차우더를 맛볼 수 있어요.", "바다사자 구경 뒤 바로 들르기 편하고, 만 12세 이하용 메뉴도 있어요."],
          kids: "https://fogharbor.com/menu/", menu: "https://fogharbor.com/menu/", map: "https://www.google.com/maps/dir/?api=1&destination=Fog+Harbor+Fish+House" },
        { name: "Crab House at PIER 39", photo: "images/food-crabhouse.webp", alt: "Crab House at PIER 39", rating: "4.3", ratingSrc: "구글", meta: "피어 39 · 던지니스 크랩 · 해산물",
          desc: ["1월은 던지니스 크랩 제철이에요. 마늘 소스에 구운 던지니스 통게를 가족끼리 나눠 먹기 좋아요.", "어린이용 맥앤치즈도 있어요."],
          kids: "https://crabhouse39.com/menu/", menu: "https://crabhouse39.com/menu/", map: "https://www.google.com/maps/dir/?api=1&destination=Crab+House+at+PIER+39" }
      ], alt: [
        { name: "Scoma’s San Francisco", photo: "images/food-scomas.webp", alt: "Scoma’s San Francisco", rating: "4.6", ratingSrc: "구글", meta: "피어 47 · 전통 해산물 식당 · 치오피노",
          desc: ["게와 조개 등 여러 해산물을 토마토 국물에 끓인 치오피노가 대표 메뉴예요.", "어린이 메뉴가 있고, 피어 39에서 출발하면 피어 47까지 걷는 시간도 잡아두면 좋아요."],
          kids: "https://ourplayday.com/places/scomas-restaurant-inc-94133", menu: "https://scomas.com/food-menu/", map: "https://www.google.com/maps/dir/?api=1&destination=Scoma%E2%80%99s+San+Francisco" }
      ] }
    ] },
    { type: "map", label: "지도",
      original_images: [{ src: "images/d24-map-original.webp", alt: "주차 → 499 Jefferson St 방문자센터 → Pier 15 익스플로라토리움 → Pier 39 크루즈 → Pier 39 K Dock → 주차장" }],
      links: [["도보 길찾기 · 주차장부터 귀환까지", "https://www.google.com/maps/dir/?api=1&origin=PIER+39+Garage+San+Francisco&destination=PIER+39+Garage+San+Francisco&waypoints=499+Jefferson+Street+San+Francisco%7CExploratorium+Pier+15%7CBlue+%26+Gold+Fleet+Pier+39%7CPier+39+K+Dock&travelmode=walking"]] },
    { type: "guide", label: "관람 안내", cards: [
      { n: "해양역사공원 방문자센터", items: [
        ["아이와", "주니어 레인저 책자를 먼저 받아요. 부두에서 본 물건·들은 소리, 배의 화물과 뱃머리 조각상 찾기가 들어 있어요."],
        ["확인", "역사 선박에 못 들어가면 대신 할 수 있는 과제를 먼저 물어보고, 끝나면 레인저에게 선서하고 배지를 받아요."] ] },
      { n: "익스플로라토리움", items: [
        ["볼거리", "Colored Shadows에서 손 그림자 색 바꾸기, 거울·착시 전시"],
        ["아이와", "서빈이는 Tinkering Studio에서 만들기, 온이는 엄마와 거울·착시 체험"],
        ["여유", "시간이 남으면 Living Systems에서 현미경으로 작은 생물 관찰"] ] },
      { n: "피어 39 K Dock", ko: ["피어 39", "https://ko.wikipedia.org/wiki/%ED%94%BC%EC%96%B4_39"], items: [
        ["아이와", "바다사자는 앞발이 크고 귀가 바깥에 보여요. 전날까지 본 코끼리물범·해달과 다른 점을 찾아봐요."] ] }
    ] },
    { type: "prep", label: "준비·주의", cards: [
      { n: "준비물", items: [
        ["활동지", "한국에서 서빈이 5–8세용 공식 활동지를 내려받아 출력해요. 2쪽은 가고 싶은 국립공원 고르기·경로 그리기, 4쪽은 발클루사호의 세 항로 잇기, 5쪽은 내 배 이름과 뱃머리 장식 그리기예요. 관찰 칸은 현장에서 채워요."],
        ["크루즈", "배 위는 바닷바람이 아주 차요. 두꺼운 겉옷과 모자를 챙겨요."],
        ["배지", "해양역사공원 활동지를 챙겨요."],
        ["귀국 준비", "저녁에 짐을 싸야 해서 아침에 여권과 항공권을 한곳에 모아 둬요."] ] } ], text: [],
      links: [["활동지 다운로드", "https://www.nps.gov/safr/learn/kidsyouth/upload/Jr_Ranger_Activity_Booklet_English_Ages_5-8.zip"], ["주니어 레인저 공식 안내", "https://www.nps.gov/safr/learn/kidsyouth/junior-ranger.htm"]] },
    { type: "cost", label: "예상 비용", text: ["익스플로라토리움·크루즈는 엄마·아빠·서빈 C3 CityPASS, 온이는 두 곳 모두 무료예요. 주차·식비 별도.", "C3 CityPASS 예상 합계 $273.85(성인 2 $163.90 + 어린이 1 $64.95 + 구매 수수료 $6.00 + 온이 1/23 아카데미 개별권 $39.00). 기존 Go City 예상 $346보다 $72.15 적고, KKday 쿠폰을 쓰면 더 줄어요.", "익스플로라토리움과 크루즈는 패스 구매 후 날짜·시간 예약이 필요해요."],
      links: [["C3 CityPASS 공식", "https://www.citypass.com/san-francisco-c3"], ["KKday", "https://www.kkday.com/ko/product/28572-san-francisco-c3-citypass"], ["예약 관리", "https://my.citypass.com"]] },
    { type: "photos", label: "사진", items: [
      { src: "images/p-hydepier.webp", cap: "하이드 스트리트 부두 · 범선 발클루서", info: "https://en.wikipedia.org/wiki/San_Francisco_Maritime_National_Historical_Park", url: "https://commons.wikimedia.org/wiki/File:San_Francisco_(CA,_USA),_Hyde_Street_Pier,_%22Balclutha%22_--_2012_--_4183.jpg" },
      { src: "images/v-explora.webp", cap: "익스플로라토리움", info: "https://en.wikipedia.org/wiki/Exploratorium", url: "https://www.exploratorium.edu/sites/default/files/2023-08/Explo_Everyday-7_0.jpg" },
      { src: "images/d24-tinkering.webp", cap: "익스플로라토리움 · Tinkering Studio", info: "https://www.exploratorium.edu/tinkering" },
      { src: "images/d24-shadows.webp", cap: "Colored Shadows", info: "https://www.exploratorium.edu/exhibits/colored-shadows" },
      { src: "images/p-ggb.webp", cap: "금문교", info: "https://en.wikipedia.org/wiki/Golden_Gate_Bridge", url: "https://commons.wikimedia.org/wiki/File:The_Golden_Gate_Bridge_from_on_the_Bay.jpg" },
      { src: "images/v-cruise.webp", cap: "금문교 크루즈", info: "https://www.blueandgoldfleet.com/", url: "https://assets-wordpress-clientsv2.s3.us-west-2.amazonaws.com/clientsv2/wp-content/uploads/sites/10/hero-photo-3-scaled-1.jpg" },
      { src: "images/p-alcatraz.webp", cap: "앨커트래즈섬", info: "https://en.wikipedia.org/wiki/Alcatraz_Island", url: "https://commons.wikimedia.org/wiki/File:Alcatraz_Island_as_seen_from_the_East.jpg" },
      { src: "images/v-wharf.webp", cap: "피셔맨스 워프", info: "https://en.wikipedia.org/wiki/Fisherman%27s_Wharf,_San_Francisco", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/2024-01/VC_SEO_San-Francisco-Fishermans-Wharf-Hotels_Argonaut-Hotel_HERO_SUPPLIED_1280x640.jpg" },
      { src: "images/p-sealions.webp", cap: "피어 39 · 바다사자", info: "https://www.pier39.com/sea-lions/", url: "https://commons.wikimedia.org/wiki/File:Pier_39_190424_Sea_Lions_02.jpg" }
    ] }
  ],
  legs: [
    { from: "burlingame", to: "wfgarage", mode: "운전", time: "약 40분", basis: "09:00 → 09:40 전후" },
    { from: "wfgarage", to: "maritimevc", mode: "도보", time: "약 20분", basis: "주차 후 → 10:15" },
    { from: "maritimevc", to: "explora", mode: "도보", time: "약 40분", basis: "11:15 → 12:00 · Pier 15" },
    { from: "explora", to: "pier39", mode: "도보", time: "약 25–30분", basis: "14:30 → 15:00 · West Marina Gate 3·4" },
    { from: "pier39", to: "wfgarage", mode: "도보", time: "약 10분", basis: "18:30 → 18:45" },
    { from: "wfgarage", to: "burlingame", mode: "운전", time: "약 30–40분", basis: "출차 → 19:15 전후" }
  ],
  map: {
    bounds: { n: 37.818, s: 37.774, w: -122.447, e: -122.385 },
    labels: [["샌프란시스코만", 37.787, -122.392]],
    side: { wfgarage: "e", burlingame: "e", maritimevc: "w", explora: "s", pier39: "n" }
  }
};
