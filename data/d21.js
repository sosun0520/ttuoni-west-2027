/* DAY 12 · 1/21 · 몬터레이 수족관 → 카멜 → 팔로알토 */
TRIP.days.d21 = {
  id: "d21", no: 12, date: "2027-01-21", dow: "목요일", city: "몬터레이·카멜", title: "몬터레이 수족관 → 카멜 → 팔로알토",
  cover: { src: "images/v-kelp.webp", alt: "몬터레이 수족관 켈프 숲", url: "https://d1v5k86lqgwnzg.cloudfront.net/assets/images/exhibits/kelp-forest/kelp-forest-TR23-0521.jpeg", info: "https://ko.wikipedia.org/wiki/%EB%AA%AC%ED%84%B0%EB%A0%88%EC%9D%B4_%EB%B2%A0%EC%9D%B4_%EC%88%98%EC%A1%B1%EA%B4%80" },
  rows: [
    { t: "08:30–09:30", title: "기상·조식", desc: "체크아웃" },
    { t: "09:45", place: "aquarium", title: "수족관 도착", desc: "주차·입장 준비" },
    { t: "10:00", title: "수족관 입장", desc: "1/21 입장권 4장", fixed: true, booking: "aquarium" },
    { t: "10:20", title: "해달 수조 이동", desc: "관람 자리 확보" },
    { t: "10:30–10:45", title: "해달 먹이 주기", desc: "수족관 회신 기준 매일 10:30 · 그날 안내 다시 확인 · 오전 시간이 없으면 15:30 시간을 보고 카멜 일정 축소", fixed: true, booking: "otter" },
    { t: "10:45–11:00", title: "Open Sea 이동", desc: "해달 관람 직후 바로 2층으로 이동" },
    { t: "11:00–11:15", title: "대형 수조 먹이 주기", desc: "정어리·참치 등", fixed: true },
    { t: "11:30–11:45", title: "바닷새 먹이 주기", desc: "선택 관람", fixed: true },
    { t: "11:45–12:15", title: "해파리·심해 전시", desc: "Into the Deep" },
    { t: "12:30–12:45", title: "켈프 숲 다이버 쇼", desc: "거대한 해조류 생태계", fixed: true },
    { t: "12:45–13:20", title: "점심", desc: "Aquarium Café" },
    { t: "13:30–13:45", title: "알바트로스 만나기", desc: "Makana · 목표 시각, 변동·취소 가능" },
    { t: "13:45–14:50", title: "터치풀·자유 관람", desc: "아이들 관심 전시 중심" },
    { t: "15:00", title: "수족관 출발", desc: "가는 길에 15:10–15:30 충전하고 카멜로 가요" },
    { t: "15:50–16:35", place: "carmel", desc: "오션 애비뉴·동화풍 건축물·골목·간식" },
    { t: "16:35–17:30", place: "carmelbeach", desc: "백사장 산책·가족사진 · 16:02가 큰 썰물(약 −0.5m)이라 모래사장이 넓게 드러나요. 일몰 17:21, 같은 무렵 동쪽 하늘에 보름달이 떠올라요." },
    { t: "17:40", title: "팔로알토권 출발", desc: "길로이까지 차로 약 60분 예상" },
    { t: "18:40–19:30", place: "gilroy", title: "저녁 · 길로이", desc: "시간 여유가 있으면 Saigon 2 Siam Bistro, 늦어지면 아울렛 근처 Ginger Cafe · 식사 40–50분" },
    { t: "20:20–20:35", q: "예상", place: "paloalto", title: "숙소 도착", desc: "길로이에서 차로 약 45–60분" }
  ],
  legs: [
    { from: "aquarium", to: "carmel", mode: "운전", time: "약 30분", basis: "15:00 → 충전 20분 → 15:50" },
    { from: "carmel", to: "carmelbeach", mode: "도보", time: "가까움" },
    { from: "carmelbeach", to: "gilroy", mode: "운전", time: "약 60분", basis: "17:40 → 18:40 전후" },
    { from: "gilroy", to: "paloalto", mode: "운전", time: "약 45–60분", basis: "→ 20:00–20:20" }
  ],
  dir: "https://www.google.com/maps/dir/?api=1&origin=Del+Mar+Parking+Lot%2C+Carmel-by-the-Sea&destination=Palo+Alto%2C+CA&travelmode=driving&waypoints=Gilroy%2C+CA",
  path: [[36.6182,-121.9017],[36.60,-121.89],[36.57,-121.90],[36.5552,-121.9226],[36.5541,-121.9292],[36.5552,-121.9226],[36.58,-121.90],[36.62,-121.85],[36.70,-121.78],[36.78,-121.72],[36.83,-121.60],[36.90,-121.53],[37.0058,-121.5683],[37.13,-121.65],[37.25,-121.80],[37.33,-121.90],[37.40,-122.04],[37.4419,-122.1430]],
  sections: [
    { type: "parking", label: "주차", lots: [{ g: "몬터레이 수족관", k: "가까운 곳", n: "Cannery Row Parking Garage", fee: "하루 최대 $5–20 (계절마다 달라요)", d: "들어갈 때 정해진 요금을 내요 · 수족관까지 걸어서", q: "Cannery Row Parking Garage, 601 Foam St, Monterey, CA" }, { g: "몬터레이 수족관", n: "근처 무료 주차 없음", d: "가장 싼 곳은 해변 쪽 Breakwater 주차장(1시간 $1.50, 하루 최대 $10) · 퍼시픽그로브 무료 칸은 2–3시간 제한이 있어요", nolink: true }, { g: "카멜", k: "가까운 곳 · 무료", n: "Sunset Center North Lot", fee: "무료", d: "카멜 마을 구경할 때", q: "Sunset Center North Parking Lot, Carmel-by-the-Sea, CA" }, { g: "카멜", k: "가까운 곳 · 무료", n: "Del Mar 주차장", fee: "무료", d: "카멜 비치 갈 때", q: "Del Mar Parking Lot, Carmel-by-the-Sea, CA" }] },
    { type: "meals", label: "식사", groups: [
      { tag: "점심", detail: "12:45–13:20 · 수족관 안", items: [
        { name: "Aquarium Café", rating: "3.0", ratingSrc: "Restaurantji", meta: "몬터레이 수족관 내 · 클램 차우더·포케 볼", desc: ["어린이용 그릴드치즈, 버거, 치즈 피자가 있어요."],
          kids: "https://www.montereybayaquarium.org/globalassets/mba/pdf/dining/aquarium-cafe-menu.pdf", menu: "https://www.montereybayaquarium.org/globalassets/mba/pdf/dining/aquarium-cafe-menu.pdf", map: "https://www.google.com/maps/dir/?api=1&destination=Aquarium%20Caf%C3%A9%20Monterey" }
      ] },
      { tag: "저녁", detail: "18:40–19:30 · 길로이", label: "1순위 · 시간 여유가 있으면", items: [
        { name: "Saigon 2 Siam Bistro", photo: "images/food-saigon2siam.webp", alt: "Saigon 2 Siam 볶음밥", rating: "4.6", ratingSrc: "원더로그", how: "매장 식사", meta: "길로이 · 1280 1st St · 베트남·태국 · 목요일 10:30–23:00", desc: ["쌀국수 $15.99, 팟타이 $15.99"], kidsMenu: "키즈 쌀국수, 키즈 볶음밥, 치킨 사테 각 $7.99", map: "https://www.google.com/maps/dir/?api=1&destination=Saigon+2+Siam+Bistro+Gilroy+CA",
          order: "https://toast.app/r/saigon-2-siam-bistro/order" }
      ], alt: [
        { name: "Ginger Cafe", photo: "images/food-gingercafe.webp", alt: "Ginger Cafe 간판", rating: "4.2", ratingSrc: "구글", how: "매장 식사", meta: "길로이 · 8657 San Ysidro Ave · 중식 · 아울렛 근처 · 매일 11:00–21:00", kidsRec: "초면 $20, 볶음밥 $20", menu: "https://www.menupix.com/sanjose/restaurants/5568757/Ginger-Cafe-Gilroy-CA", map: "https://www.google.com/maps/dir/?api=1&destination=Ginger+Cafe+Gilroy+CA" }
      ], altLabel: "2순위 · 일정이 밀리면" }
    ] },
    { type: "guide", label: "관람 안내", cards: [
      { n: "카멜 마을 · 카멜 비치", items: [
        ["볼거리", "동화책에 나올 법한 뾰족 지붕 오두막집이 골목마다 숨어 있어요."],
        ["아이와", "하얀 모래 해변이라 모래놀이하기 좋아요. 강아지와 산책 나온 사람이 많아요."] ] },
      { n: "몬터레이 베이 수족관", ko: ["몬터레이 베이 수족관", "https://ko.wikipedia.org/wiki/%EB%AA%AC%ED%84%B0%EB%A0%88%EC%9D%B4_%EB%B2%A0%EC%9D%B4_%EC%88%98%EC%A1%B1%EA%B4%80"], items: [
        ["볼거리", "해달 수조, 2층 높이 켈프 숲, 큰 창으로 보는 Open Sea, 빛나는 해파리 전시"],
        ["아이와", "새로 연 가족 전시관 Ocean in Motion은 2–6세 눈높이라 온이가 아프리카펭귄을 보고 물놀이하며 쉬어 가기 좋아요. 가오리 터치풀에서는 손바닥을 펴고 살살 만져요."],
        ["사진", "뒤쪽 바다 데크에서 몬터레이만을 배경으로 · 운이 좋으면 바다에서 노는 야생 해달도 보여요."] ] }
    ] },
    { type: "map", label: "지도",
      links: [["수족관 → 카멜 마을 · 운전 약 30분", "https://www.google.com/maps/dir/?api=1&origin=Monterey+Bay+Aquarium&destination=Sunset+Center+North+Lot%2C+Carmel-by-the-Sea&travelmode=driving"], ["카멜 마을 → 카멜 비치 도보", "https://www.google.com/maps/dir/?api=1&origin=Ocean+Avenue+and+San+Carlos+Street%2C+Carmel-by-the-Sea&destination=Carmel+Beach%2C+Carmel-by-the-Sea&travelmode=walking"]],
      original: { src: "images/d21-map-original.webp", alt: "수족관 → 카멜 마을 → 카멜 비치 → 길로이 → 팔로알토" } },
    { type: "prep", label: "준비·주의", cards: [
      { n: "준비물", items: [
        ["카멜 비치", "모래놀이를 하면 옷이 젖어요. 수건과 여벌 옷을 차에 둬요."],
        ["옷", "바닷가 오후는 쌀쌀해요. 겉옷을 챙겨요."] ] },
      { n: "주의", items: [
        ["차 안", "짐이나 귀중품이 밖에서 보이지 않게 해요."] ] } ], text: [],
      roads: { routes: [{ hw: ["CA-1", "CA-156", "US-101"] }] },
      links: [["도로 상태 · CA-1·156·US-101", "https://roads.dot.ca.gov/roadscell.php?roadnumber=1+156+101"], ["공식 프로그램 안내", "https://www.montereybayaquarium.org/visit/schedule"]] },
    { type: "photos", label: "사진", items: [
      { src: "images/v-mbadeck.webp", cap: "몬터레이 베이 수족관", info: "https://ko.wikipedia.org/wiki/%EB%AA%AC%ED%84%B0%EB%A0%88%EC%9D%B4_%EB%B2%A0%EC%9D%B4_%EC%88%98%EC%A1%B1%EA%B4%80", url: "https://d1v5k86lqgwnzg.cloudfront.net/assets/images/buildings/exteriors-and-tide-pool-deck/back-deck-TR19-0023.jpg" },
      { src: "images/v-otters.webp", cap: "해달", info: "https://ko.wikipedia.org/wiki/%EB%AA%AC%ED%84%B0%EB%A0%88%EC%9D%B4_%EB%B2%A0%EC%9D%B4_%EC%88%98%EC%A1%B1%EA%B4%80", url: "https://d1v5k86lqgwnzg.cloudfront.net/assets/images/animals/marine-mammals/sea-otter-spa-TR25-0694.jpg" },
      { src: "images/v-otterpup.webp", cap: "해달", info: "https://ko.wikipedia.org/wiki/%EB%AA%AC%ED%84%B0%EB%A0%88%EC%9D%B4_%EB%B2%A0%EC%9D%B4_%EC%88%98%EC%A1%B1%EA%B4%80", url: "https://d1v5k86lqgwnzg.cloudfront.net/assets/images/animals/marine-mammals/sea-otter-pup-surrogate-rw12-451.jpg" },
      { src: "images/v-kelp.webp", cap: "켈프 숲", info: "https://ko.wikipedia.org/wiki/%EB%AA%AC%ED%84%B0%EB%A0%88%EC%9D%B4_%EB%B2%A0%EC%9D%B4_%EC%88%98%EC%A1%B1%EA%B4%80", url: "https://d1v5k86lqgwnzg.cloudfront.net/assets/images/exhibits/kelp-forest/kelp-forest-TR23-0521.jpeg" },
      { src: "images/v-sardines.webp", cap: "켈프 숲 · 정어리 떼", info: "https://ko.wikipedia.org/wiki/%EB%AA%AC%ED%84%B0%EB%A0%88%EC%9D%B4_%EB%B2%A0%EC%9D%B4_%EC%88%98%EC%A1%B1%EA%B4%80", url: "https://assets.montereybayaquarium.org/general/images/exhibits/kelp-forest/kelp-forest-sardines-tr17-0715.jpg" },
      { src: "images/d21-opensea.webp", cap: "Open Sea 대형 수조", info: "https://www.montereybayaquarium.org/" },
      { src: "images/v-jelly.webp", cap: "해파리 전시", info: "https://ko.wikipedia.org/wiki/%EB%AA%AC%ED%84%B0%EB%A0%88%EC%9D%B4_%EB%B2%A0%EC%9D%B4_%EC%88%98%EC%A1%B1%EA%B4%80", url: "https://d1v5k86lqgwnzg.cloudfront.net/assets/images/animals/invertebrates/moon-jelly-tr19-0303.jpg" },
      { src: "images/p-carmelcottage.webp", cap: "카멜 동화풍 오두막", info: "https://en.wikipedia.org/wiki/Carmel-by-the-Sea,_California", url: "https://commons.wikimedia.org/wiki/File:Carmel_Weavers_Studio_outside_entrance.jpg" },
      { src: "images/p-carmelbeach.webp", cap: "카멜 비치 일몰", info: "https://en.wikipedia.org/wiki/Carmel_Beach", url: "https://commons.wikimedia.org/wiki/File:-Lovebirds_on_Carmel_Beach,_at_sunset_(51540271068).jpg" }
    ] }
  ],
  map: {
    bounds: { n: 37.50, s: 36.47, w: -122.50, e: -121.30 },
    terrain: [ { name: "", poly: TRIP.geo.sea, tone: "sea" }, { name: "", poly: TRIP.geo.bay, tone: "sea" } ],
    labels: [["몬터레이만", 36.80, -122.00], ["태평양", 37.10, -122.20]],
    side: { aquarium: "e", carmel: "e", carmelbeach: "w", gilroy: "e", paloalto: "e" }
  }
};
