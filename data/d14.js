/* DAY 05 · 1/14 · 후버댐 → 미드호 → 라스베이거스 스트립 */
TRIP.days.d14 = {
  id: "d14", no: 5, date: "2027-01-14", dow: "목요일", city: "라스베이거스", title: "후버댐 → 미드호 → 라스베이거스 스트립",
  cover: { src: "images/v-bellnight.webp", alt: "벨라지오 분수와 라스베이거스 야경", url: "https://travelnevada.com/wp-content/uploads/2019/07/must-see-in-las-vegas-nevada.webp", info: "https://en.wikipedia.org/wiki/Fountains_of_Bellagio" },
  rows: [
    { t: "08:30", title: "기상·조식", desc: "외출 준비" },
    { t: "09:00", place: "bellagio", title: "라스베이거스 출발", desc: "벨라지오 숙소 주차장에서 출발 · 후버댐 네바다 쪽 주차장으로" },
    { t: "09:50–10:20", place: "hoover", title: "후버댐 주차·보안검색", desc: "주차 후 방문자센터에서 그날 시간표 확인" },
    { t: "10:30–11:00", title: "발전소 내부 투어", desc: "10:30 목표 · 표에는 09:00으로 적혀 있지만 그날 아무 때나 입장 가능 · 해설 대본은 메일로 받아 둠", booking: "hoover" },
    { t: "11:00–11:40", title: "방문자센터 체험 전시", desc: "가족 티켓에 포함" },
    { t: "11:40–12:10", title: "전망대·댐 외부 관람", desc: "전망대 포함 · 다음 구간 주차장 복귀 시간 고려" },
    { t: "12:25–13:05", place: "lakemeadvc", desc: "미드호 레인저가 메일로 보내 준 책자를 집에서 미리 풀어 와서 보여 주고 선서 · 배지 받기 · 온이는 색칠·그리기 쪽만 해도 된다고 했어요", mission: "lakemead" },
    { t: "13:50–14:35", place: "phobeyond", title: "점심 · Pho & Beyond", desc: "미드호에서 차로 약 45분 · 베트남 쌀국수" },
    { t: "14:45–15:05", title: "점심 뒤 충전", desc: "식당에서 차로 약 10분" },
    { t: "15:15", place: "bellagio", title: "벨라지오 주차", desc: "충전소에서 차로 약 10분 · 숙소 주차장에 차를 두고 이날은 끝까지 걸어서 다녀요 · 베네시안까지 약 1.5km, 20–25분" },
    { t: "15:40–17:15", title: "스트립 호텔 도보 투어", desc: "베네시안 앞에서 시작 · 윈(15–25분) → 팔라조(15–20분) → 베네시안 운하·광장(5–15분) → 시저스 팰리스(15–25분) → 벨라지오(10–20분) · 16:45까지 베네시안을 나오지 못하면 시저스는 생략하고 벨라지오로" },
    { t: "17:15–18:00", title: "저녁 · 벨라지오 안", desc: "Noodles Bellagio 또는 Snacks 중 당일 선택 · 아이들 컨디션과 대기 시간을 보고 골라요" },
    { t: "18:00", title: "O쇼 입장 준비", desc: "벨라지오 O Theatre" },
    { t: "18:30–20:00", title: "O쇼 〈O〉", desc: "Vegas.com · Category B · Section 102 / Row G / Seats 15–18 · 벨라지오 컨시어지 회신(12/1): 만 3세부터 입장, 모두 표 필요 · 입구에서 나이를 물으면 회신 메일을 보여 줘요", fixed: true, booking: "oshow" },
    { t: "공연 후", title: "벨라지오 분수쇼·야경", desc: "날씨·분수 운영 확인 · 끝나면 바로 숙소로" }
  ],
  legs: [
    { from: "bellagio", to: "hoover", mode: "운전", time: "약 53분" },
    { from: "hoover", to: "lakemeadvc", mode: "운전", time: "약 15분" },
    { from: "lakemeadvc", to: "phobeyond", mode: "운전", time: "약 45분", basis: "13:05 → 13:50 · 점심" },
    { from: "phobeyond", to: "bellagio", mode: "운전", time: "약 15분", basis: "14:35 → 충전 20분 → 15:15 · 숙소 주차" },
    { from: "bellagio", to: "venetian", mode: "도보", time: "약 20–25분", basis: "15:15 → 15:40 도보 투어 시작" }
  ],
  dir: "https://www.google.com/maps/dir/?api=1&origin=Bellagio+Las+Vegas&destination=Bellagio+Las+Vegas&travelmode=driving&waypoints=Hoover+Dam+Parking+Garage%7CLake+Mead+Visitor+Center%7CPho+%26+Beyond+3650+S+Decatur+Blvd+Las+Vegas",
  path: [[36.1126,-115.1767],[36.08,-115.12],[36.04,-115.03],[35.99,-114.93],[35.975,-114.85],[36.0130,-114.7990],[36.005,-114.76],[36.0160,-114.7377],[36.005,-114.76],[36.0130,-114.7990],[35.975,-114.85],[35.99,-114.93],[36.04,-115.03],[36.08,-115.12],[36.10,-115.19],[36.1255,-115.2085],[36.12,-115.19],[36.1126,-115.1767]],
  sections: [
    { type: "parking", label: "주차", lots: [{ g: "후버댐", k: "가까운 곳", n: "후버댐 주차장", fee: "$10", d: "네바다 쪽 방문자센터 바로 옆 주차 건물", q: "Hoover Dam Parking Garage, Boulder City, NV" }, { g: "후버댐", k: "무료", n: "애리조나 쪽 13번·14번 주차장", fee: "무료", d: "댐 건너 애리조나 쪽 언덕 위라 댐을 걸어서 건너와요", q: "Hoover Dam Arizona Parking Lot 13", ll: [36.0151, -114.7337] }, { g: "미드호 방문자센터", k: "가까운 곳 · 무료", n: "미드호 방문자센터 주차장", fee: "무료", q: "Lake Mead Visitor Center, 601 Lakeshore Rd, Boulder City, NV" }, { g: "숙소 · 스트립", k: "가까운 곳", n: "벨라지오 셀프 주차장", fee: "숙박객은 하루 $20", d: "미드호에서 돌아와 세워 두고, 저녁·O쇼까지 걸어서 다녀요", q: "Bellagio Self Parking, Las Vegas, NV" }] },
    { type: "meals", label: "식사", groups: [
      { tag: "점심", detail: "13:50–14:35 · 차이나타운", label: "확정", items: [
        { name: "Pho & Beyond Chinatown", photo: "images/food-phobeyond.webp", alt: "Pho & Beyond 소고기 쌀국수", rating: "4.5", ratingSrc: "옐프",
          meta: "라스베이거스 차이나타운 · 3650 S Decatur Blvd · 베트남 쌀국수 · 매일 10:00–22:00", desc: ["양지 쌀국수 $15, 닭가슴살 쌀국수 $15, 콤비네이션 쌀국수 $18, 에그롤·스프링롤"],
          how: "매장 식사", rec: "콤비네이션 쌀국수", kidsRec: "닭가슴살 쌀국수 또는 양지 쌀국수",
          order: "https://www.doordash.com/store/pho%26beyond-chinatown-las-vegas-33458771/",
          map: "https://www.google.com/maps/dir/?api=1&destination=Pho+%26+Beyond+3650+S+Decatur+Blvd+Las+Vegas+NV" }
      ] },
      { tag: "저녁", detail: "17:15–18:00 · 벨라지오", alt: [
        { name: "Noodles Bellagio", photo: "images/food-noodles.webp", alt: "벨라지오 Noodles 매장 입구", rating: "3.6", ratingSrc: "구글",
          meta: "벨라지오 카지노 · 바카라 바 근처 · 아시아 면·밥 요리 · 일–목 11:00–23:00", desc: ["쌀국수, 우동, 팟타이, 죽(콘지), 덮밥이 있어요.", "식사 후 같은 호텔 안에서 O쇼 극장으로 걸어가요."],
          how: "매장 식사", menu: "https://bellagio.mgmresorts.com/en/restaurants/noodles.html", map: "https://www.google.com/maps/dir/?api=1&destination=Noodles+Bellagio",
          order: "https://bellagio.mgmresorts.com/en/restaurants/noodles.html" },
        { name: "Snacks at Bellagio", photo: "images/food-snacks.webp", alt: "벨라지오 Snacks 매장 입구",
          meta: "벨라지오 카지노 · 경마·스포츠북 옆 · 간편식 · 24시간 · 예약 없음", desc: ["버거, 감자튀김, 피자, 샐러드"],
          how: "포장 주문", pre: true, map: "https://www.google.com/maps/dir/?api=1&destination=Snacks+Bellagio+Las+Vegas",
          order: "https://bellagio.mgmresorts.com/en/restaurants/snacks.html" }
      ], altLabel: "당일 선택 · 둘 중 하나 · O쇼 18:00 입장에 맞춰요" }
    ] },
    { type: "guide", label: "관람 안내", cards: [
      { n: "미드호", ko: ["미드호", "https://ko.wikipedia.org/wiki/%EB%AF%B8%EB%93%9C%ED%98%B8"], items: [
        ["볼거리", "후버댐이 콜로라도강을 막아서 생긴 호수예요. 미국에서 물을 가장 많이 담을 수 있는 인공 호수예요."],
        ["아이와", "방문자센터 전시에서 사막에 사는 동물과 호수의 물이 어디로 가는지 찾아봐요."] ] },
      { n: "스트립", ko: ["라스베이거스 스트립", "https://ko.wikipedia.org/wiki/%EB%9D%BC%EC%8A%A4%EB%B2%A0%EC%9D%B4%EA%B1%B0%EC%8A%A4_%EC%8A%A4%ED%8A%B8%EB%A6%BD"], items: [
        ["볼거리", "베네시안 안에는 이탈리아 베네치아처럼 운하와 곤돌라가 있고, 천장은 하늘처럼 칠해져 있어요."],
        ["아이와", "벨라지오 온실은 계절마다 꽃과 장식이 바뀌어요. 이번엔 어떤 동물 장식이 있는지 찾아봐요."] ] },
      { n: "O쇼 · 분수쇼", items: [
        ["볼거리", "O쇼 무대는 커다란 수영장이에요. 물이 무대가 됐다가 순식간에 바닥이 돼요."],
        ["아이와", "벨라지오 분수는 밤에 15분마다 음악에 맞춰 춤춰요. 물줄기가 얼마나 높이 올라가는지 봐요."] ] },
      { n: "후버댐", ko: ["후버 댐", "https://ko.wikipedia.org/wiki/%ED%9B%84%EB%B2%84_%EB%8C%90"], items: [
        ["볼거리", "발전소 투어는 엘리베이터로 협곡 바위 안까지 내려가 거대한 발전기들을 바로 위에서 봐요."],
        ["아이와", "댐 위 두 탑의 시계가 1시간 차이가 나요. 네바다와 애리조나 시간이 달라서예요. 주 경계선을 한 발씩 걸쳐 서 보기."],
        ["사진", "방문자센터 꼭대기 전망대에서 댐 아래쪽 강과 다리를 한 번에 담아요."] ] }
    ] },
    { type: "map", label: "지도",
      links: [["스트립 도보 구간 참고", "https://whatsonvegas.com/strip-hotels-in-order/"]],
      original: { src: "images/d14-map-original.webp", alt: "벨라지오 → 후버댐 → 미드호 방문자센터 → 베네시안" } },
    { type: "prep", label: "준비·주의", cards: [
      { n: "준비물", items: [
        ["O쇼", "배낭과 쇼핑백은 들고 들어갈 수 없어요. 가로 23cm쯤 되는 작은 가방만 들어가요."],
        ["후버댐", "보안검색이 있어서 가방은 작게, 칼 같은 날카로운 물건은 빼고 가요."],
        ["오후 도보", "스트립을 2시간 넘게 걸어요. 유모차와 편한 신발을 챙겨요."] ] },
      { n: "주의", items: [
        ["O쇼 입장", "문은 공연 30분 전에 열려요. 공연은 쉬는 시간 없이 90분이에요. 시작하면 문이 닫히고, 늦으면 직원이 적당한 때 안내해 줄 때까지 기다려야 해요."] ] } ], text: [],
      links: [["후버댐 투어·포함 시설", "https://www.usbr.gov/lc/hooverdam/service/index.html"], ["후버댐 주차·보안검색", "https://www.usbr.gov/lc/hooverdam/service/directions.html"], ["미드호 방문자센터", "https://www.nps.gov/lake/planyourvisit/visitorcenters.htm"]] },
    { type: "photos", label: "사진", items: [
      { src: "images/p-hoover.webp", cap: "후버댐", info: "https://ko.wikipedia.org/wiki/%ED%9B%84%EB%B2%84_%EB%8C%90", url: "https://commons.wikimedia.org/wiki/File:Hoover_Dam_and_Black_Canyon_seen_from_the_Mike_O%27Callaghan%E2%80%93Pat_Tillman_Memorial_Bridge,_panorama,_Arizona%E2%80%93Nevada.jpg" },
      { src: "images/d14-hoover.webp", cap: "후버댐 발전소 내부", info: "https://ko.wikipedia.org/wiki/%ED%9B%84%EB%B2%84_%EB%8C%90" },
      { src: "images/p-lakemead.webp", cap: "미드호", info: "https://ko.wikipedia.org/wiki/%EB%AF%B8%EB%93%9C%ED%98%B8", url: "https://commons.wikimedia.org/wiki/File:Sentinel_Island_in_Lake_Mead,_Lake_Mead_National_Recreation_Area,_Nevada.jpg" },
      { src: "images/v-gondola.webp", cap: "베네시안 곤돌라", info: "https://en.wikipedia.org/wiki/The_Venetian_Las_Vegas", url: "https://travelnevada.com/wp-content/uploads/2024/04/Gondola-Ride-at-the-Venetian-1024x576-1.jpg" },
      { src: "images/d14-wynn.webp", cap: "윈 호텔", info: "https://en.wikipedia.org/wiki/Wynn_Las_Vegas" },
      { src: "images/v-venetian.webp", cap: "베네시안 호텔", info: "https://en.wikipedia.org/wiki/The_Venetian_Las_Vegas", url: "https://www.venetianlasvegas.com/content/dam/vlvweb/towers/exterior-1_1200x800.jpg" },
      { src: "images/p-bellcons.webp", cap: "벨라지오 실내정원", info: "https://en.wikipedia.org/wiki/Bellagio_(resort)", url: "https://commons.wikimedia.org/wiki/File:Bellagio_Conservatory_%26_Botanical_Gardens_(14482253185).jpg" },
      { src: "images/v-bellfount.webp", cap: "벨라지오 분수쇼", info: "https://en.wikipedia.org/wiki/Fountains_of_Bellagio", url: "https://travelnevada.com/wp-content/uploads/2019/07/bellagio-fountains-1024x576.jpg" }
    ] }
  ],
  map: {
    bounds: { n: 36.18, s: 35.93, w: -115.37, e: -114.68 },
    terrain: [
      { name: "미드호", poly: [[36.17,-114.86],[36.12,-114.80],[36.07,-114.78],[36.03,-114.74],[36.02,-114.77],[36.05,-114.82],[36.09,-114.86],[36.13,-114.90],[36.17,-114.92]], tone: "sea" }
    ],
    labels: [["라스베이거스 스트립", 36.145, -115.12], ["볼더시티", 35.955, -114.86]],
    side: { venetian: "n", bellagio: "s", phobeyond: "w" }
  }
};
