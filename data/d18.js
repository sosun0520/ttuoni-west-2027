/* DAY 09 · 1/18 · LA 자연사박물관 → 캘리포니아 사이언스 센터 */
TRIP.days.d18 = {
  id: "d18", no: 9, date: "2027-01-18", dow: "월요일", city: "LA", title: "LA 자연사박물관 → 캘리포니아 사이언스 센터",
  cover: { src: "images/d18-endeavour.webp", alt: "엔데버 · 수직 발사 자세" },
  rows: [
    { t: "08:00", place: "la", title: "기상·조식", desc: "MLK Day 공휴일" },
    { t: "09:15", place: "expopark", title: "엑스포지션 파크 주차", desc: "공휴일 혼잡을 고려해 입장 준비 · 자연사박물관까지 도보 약 7–10분" },
    { t: "09:30–09:45", title: "자연사박물관 입장", desc: "성인 2명·어린이 2명. 안내데스크에서 초록색 공룡 Gnatalie부터 관람해요. · Nature Lab·Discovery Center·특별전 운영 여부도 확인", fixed: true, booking: "nhm" },
    { t: "09:45–10:20", title: "공룡관", desc: "티라노사우루스 성장 단계 표본부터 천천히 관람" },
    { t: "10:20–10:50", title: "Nature Lab", desc: "생물과 생태계 관찰" },
    { t: "10:50–11:20", title: "Discovery Center", desc: "곤충 관찰·체험 목표. 운영 여부는 안내데스크에서 확인" },
    { t: "11:20–11:35", title: "Unearthed: Raw Beauty", desc: "희귀 광물 특별전" },
    { t: "11:35–11:45", title: "Gem & Mineral Hall", desc: "보석·광물 관람" },
    { t: "11:45–12:35", title: "점심", desc: "Neighborhood Grill 또는 NHM Commons Café" },
    { t: "12:35–12:50", title: "사이언스 센터 이동", desc: "도보 약 4–6분 · 12:50 도착 목표, 13:00 예약 입장 준비" },
    { t: "13:00", title: "우주항공센터 입장", desc: "Samuel Oschin Air & Space Center · 가족 4인 $16", fixed: true, booking: "airspace" },
    { t: "13:00–14:00", title: "엔데버 관람", desc: "13:00 우주항공센터 예약 입장 후 관람 · 도입 영상, 우주왕복선, 가족사진", fixed: true, guide: "14:00에 촬영을 마치고 Shuttle Launch Tower 표지를 따라가요. 엘리베이터 대기열은 직원에게 확인해요." },
    { t: "14:00–14:15", title: "런치타워 이동", desc: "입장 준비 · 대기 시 앞 전시 단축" },
    { t: "14:15–14:45", title: "Shuttle Launch Tower", desc: "Elevator · 가족 4인 $40", fixed: true, booking: "tower" },
    { t: "14:45–15:15", title: "Shuttle Gallery", desc: "조종석·로켓 전시" },
    { t: "15:15–15:55", title: "대한항공 항공관", desc: "보잉 747·항공 체험" },
    { t: "15:55–16:40", title: "우주 탐사관", desc: "화성 로버·탐사 체험" },
    { t: "16:40–17:00", title: "자유 관람", desc: "시간이 남으면 GAME ON! 또는 Ecosystems" },
    { t: "17:00", title: "퇴장", desc: "주차장으로 이동" },
    { t: "17:20–17:50", title: "버넌 · 충전", desc: "엑스포지션 파크에서 차로 약 10–15분" },
    { t: "18:10", place: "la", title: "숙소에서 저녁" }
  ],
  sections: [
    { type: "parking", label: "주차", lots: [{ g: "자연사박물관 · 과학박물관", k: "가까운 곳", n: "엑스포지션 파크 Blue Structure", fee: "하루 $20 (시간 상관없이 한 번)", d: "두 박물관 사이 · 3855 S Figueroa St · 꽉 차면 같은 요금의 Orange Structure(3975 Bill Robertson Ln)", q: "Exposition Park Blue Structure, 3855 S Figueroa St, Los Angeles, CA" }, { g: "자연사박물관 · 과학박물관", k: "무료", n: "공원 주변 LA시 거리 미터 칸", fee: "1/18은 무료 (마틴 루서 킹 데이라 시 미터 단속 없음)", d: "Vermont Ave나 Exposition Blvd 쪽 · 미터에 '휴일에도 단속' 표시가 있으면 돈을 내요 · 박물관까지 걸어서 10분 안팎", q: "S Vermont Ave & Exposition Blvd, Los Angeles, CA" }], text: ["공휴일에는 주차·입장 시간이 더 걸릴 수 있어요."] },
    { type: "meals", label: "식사", groups: [
      { tag: "점심", detail: "11:45–12:35 · 자연사박물관 안", items: [
        { name: "Neighborhood Grill", photo: "images/food-nhmgrill.webp", alt: "Neighborhood Grill 음식", rating: "3.6", ratingSrc: "구글",
          meta: "LA 자연사박물관 Level G · 피자·샌드위치", desc: ["박물관 안에서 점심을 먹고 오후 일정을 이어가기 좋아요.", "어린이 콤보에는 치킨 텐더와 그릴드치즈가 있어요."],
          kids: "https://nhm.org/sites/default/files/2023-11/NeighborhoodGrillMenu.pdf", menu: "https://nhm.org/sites/default/files/2023-11/NeighborhoodGrillMenu.pdf", map: "https://www.google.com/maps/dir/?api=1&destination=Neighborhood%20Grill%20Natural%20History%20Museum%20Los%20Angeles%20California" },
        { name: "NHM Commons Café", photo: "images/food-nhmcafe.webp", alt: "NHM Commons 건물 입구", rating: "3.4", ratingSrc: "구글",
          meta: "LA 자연사박물관 로비 · South LA Cafe · 간단한 식사", desc: ["엠파나다나 샐러드, 과일로 가볍게 점심을 먹을 수 있어요.", "아이들이 많이 배고프지 않거나 전시를 빨리 이어 보고 싶을 때 들르기 편해요."],
          menu: "https://nhm.org/plan-your-visit/shopping-dining", map: "https://www.google.com/maps/dir/?api=1&destination=NHM%20Commons%20Caf%C3%A9%20Los%20Angeles" }
      ] }
    ] },
    { type: "guide", label: "관람 안내", cards: [
      { n: "우주항공센터 · 엔데버", ko: ["인데버 우주왕복선", "https://ko.wikipedia.org/wiki/%EC%9D%B8%EB%8D%B0%EB%B2%84_%EC%9A%B0%EC%A3%BC%EC%99%95%EB%B3%B5%EC%84%A0"], items: [
        ["볼거리", "엔데버는 우주에 25번 다녀온 진짜 우주왕복선이에요. 발사하는 모습처럼 연료 탱크와 로켓을 붙여 세워 두었어요."],
        ["아이와", "왕복선 배 쪽에 붙은 검은 타일을 찾아봐요. 우주에서 돌아올 때 뜨거운 열을 막아 줘요."] ] },
      { n: "자연사박물관", items: [
        ["볼거리", "공룡관의 티라노사우루스 성장 단계 표본(아기·청소년·어른)을 순서대로 비교해요."],
        ["아이와", "Nature Lab에서는 살아 있는 동물을 가까이 보고, 보석관에서는 서빈이가 제일 마음에 드는 돌을 하나 골라 봐요."],
        ["순서", "초록 공룡 Gnatalie 사진을 먼저 찍고 공룡관으로 들어가요."] ] }
    ] },
    { type: "map", label: "지도",
      links: [["도보 길찾기 · 주차장 → 박물관 → 사이언스 센터", "https://www.google.com/maps/dir/?api=1&origin=Blue+Parking+Structure%2C+550+Exposition+Park+Dr%2C+Los+Angeles%2C+CA&waypoints=Natural+History+Museum+of+Los+Angeles+County&destination=California+Science+Center&travelmode=walking"], ["엑스포지션 파크 지도", "https://californiasciencecenter.org/sites/default/files/images/2024-05/Exposition%20Park%20Map%20-%20updated%20091223.jpg"]] },
    { type: "guide", label: "층별 동선", text: ["우주항공센터 관람 동선"],
      list: ["정문으로 들어가 에스컬레이터로 2층", "2층 우주항공센터 입구 · 도입 영상 보기", "13:00 엔데버 전시 · 우주항공센터 예약 입장 후 관람 · 가족사진", "14:15 런치타워 · 엔데버 옆 엘리베이터", "셔틀 전시 → 대한항공 747 → 화성 탐사", "시간이 남으면 Ecosystems"],
      images: [
        { title: "본관 1층", pins: [["1", 62.6, 77], ["↑", 64.3, 53]], src: "images/d18-floor1.webp", alt: "캘리포니아 사이언스 센터 본관 1층 공식 지도" },
        { title: "본관 2층", pins: [["2", 78, 33], ["3–5 →", 89, 12], ["6", 10, 46]], src: "images/d18-floor2.webp", alt: "캘리포니아 사이언스 센터 본관 2층 공식 지도" }
      ],
      links: [["공식 PDF 원본", "https://californiasciencecenter.org/sites/default/files/documents/2024-03/CSC-Visitor-Map-2024.pdf"]] },
    { type: "prep", label: "준비·주의", cards: [
      { n: "준비물", items: [
        ["입장권", "자연사박물관과 우주항공센터 입장권을 패스 화면에서 바로 꺼낼 수 있게 해 둬요."],
        ["편한 차림", "박물관 두 곳을 하루 종일 걸어요. 편한 신발과 가벼운 겉옷이면 돼요."] ] },
      { n: "주의", items: [
        ["예약 시간", "우주항공센터 입장은 13:00이에요. 점심을 늦게 시작하면 바로 넘어가요."] ] } ], text: [],
      links: [["Raw Beauty 전시 안내", "https://nhm.org/unearthed-rare-mineral-exhibition"]] },
    { type: "cost", label: "예상 비용", text: ["결제 완료 $106 · 자연사박물관 일반입장 $50 + 우주항공센터 $16 + 발사 타워 $40. Raw Beauty는 일반입장에 포함. 주차·식비 별도. 자연사박물관 범고래 특별전(Orcas: Our Shared Future, 2027년 4월까지)은 따로 표를 사야 해요."] },
    { type: "photos", label: "사진", items: [
      { group: "LA 자연사박물관" },
      { src: "images/d18-naturelab.webp", cap: "Nature Lab", info: "https://nhm.org/experience-nhm/exhibitions-natural-history-museum/nature-lab" },
      { src: "images/d18-rawbeauty.webp", cap: "Unearthed: Raw Beauty", info: "https://nhm.org/unearthed-rare-mineral-exhibition" },
      { src: "images/d18-dinohall.webp", cap: "티라노사우루스 성장 단계", info: "https://nhm.org/dinohall" },
      { src: "images/d18-gnatalie.webp", cap: "Gnatalie", info: "https://nhm.org/calendar/commons-opening-celebration" },
      { src: "images/d18-gems.webp", cap: "보석·광물관", info: "https://nhm.org/experience-nhm/exhibitions-natural-history-museum/gem-and-mineral-hall" },
      { src: "images/d18-dinoview.webp", cap: "공룡관 전경", info: "https://nhm.org/dig-september-2021" },
      { group: "캘리포니아 사이언스 센터" },
      { src: "images/d18-endeavour.webp", cap: "엔데버", info: "https://ko.wikipedia.org/wiki/%EC%9D%B8%EB%8D%B0%EB%B2%84_%EC%9A%B0%EC%A3%BC%EC%99%95%EB%B3%B5%EC%84%A0" },
      { src: "images/d18-tower.webp", cap: "런치타워", info: "https://californiasciencecenter.org/" },
      { src: "images/d18-747.webp", cap: "대한항공 항공관 · 보잉 747", info: "https://californiasciencecenter.org/" },
      { src: "images/d18-mars.webp", cap: "화성 탐사 · 퍼서비어런스 로버", info: "https://californiasciencecenter.org/" }
    ] }
  ],
  legs: [
    { from: "la", to: "expopark", mode: "운전", time: "", basis: "→ 09:15 주차" },
    { from: "expopark", to: "la", mode: "운전", time: "", basis: "17:00 퇴장 → 충전 30분 → 18:10 숙소" }
  ],
  dir: "https://www.google.com/maps/dir/?api=1&destination=Exposition+Park+Blue+Structure%2C+3855+S+Figueroa+St%2C+Los+Angeles%2C+CA&travelmode=driving",
  map: {
    bounds: { n: 34.075, s: 33.995, w: -118.335, e: -118.195 },
    side: { la: "e", expopark: "w" }
  }
};
