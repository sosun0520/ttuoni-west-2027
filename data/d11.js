/* DAY 02 · 1/11 · 벌링게임 · 시차 적응 */
TRIP.days.d11 = {
  id: "d11", no: 2, date: "2027-01-11", dow: "월요일", city: "벌링게임", title: "벌링게임 · 시차 적응",
  cover: { src: "images/p-burlave.webp", alt: "꽃이 핀 벌링게임 애비뉴", url: "https://commons.wikimedia.org/wiki/File:Burlingame_Avenue,_Burlingame,_California,_September_2002.jpg", info: "https://en.wikipedia.org/wiki/Burlingame,_California" },
  rows: [
    { t: "08:30 전후", title: "기상·조식", desc: "시차와 아이들 컨디션에 맞춰 조정" },
    { t: "오전~15:00", who: "아빠", title: "써니베일 업무", desc: "한미은행 방문" },
    { t: "오전·13:00 이후", who: "엄마·서빈·온이", title: "숙소 휴식", desc: "숙소에서 여유 있게 쉬기" },
    { t: "11:30–13:00", who: "엄마·서빈·온이", title: "벌링게임 애비뉴 점심", desc: "맑으면 Blue Line Pizza → Washington Park 놀이터 / 비 오면 Crepevine → Burlingame Main Library" },
    { t: "15:00 이후", title: "가족 합류", desc: "업무가 끝나는 시각에 맞춰 조정" },
    { t: "17:30", title: "온이 엘림 어린이집 방문", desc: "Elim Family Daycare · 방문 약속", fixed: true },
    { t: "방문 후", title: "숙소에서 저녁·휴식", desc: "다음 날 외출 준비" }
  ],
  sections: [
    { type: "parking", label: "주차", text: ["숙소 주차 이용. 업무 방문지 주차는 예약 안내 확인."] },
    { type: "prep", label: "준비·주의", cards: [
      { n: "준비물", items: [
        ["카시트", "다음 날 쓸 카시트를 미리 차에 달아 둬요."],
        ["다음 날 차", "물, 간식, 멀미약, 휴지, 비닐봉지를 차에 둘 작은 가방 하나에 모아요."],
        ["헨리 코웰", "집에서 끝낸 주니어 레인저 책자를 챙겨요."] ] },
      { n: "주의", items: [
        ["일정", "이날은 숙소에서 쉬는 게 기본이에요."],
        ["업무 방문", "방문 주소와 주차는 출발 전에 확인해요."],
        ["시차", "오후에 많이 졸려요. 낮잠은 짧게 자야 밤에 잘 자요."] ] } ], text: [] },
    { type: "photos", label: "사진", items: [
      { src: "images/p-burlave.webp", cap: "벌링게임 애비뉴", info: "https://en.wikipedia.org/wiki/Burlingame,_California", url: "https://commons.wikimedia.org/wiki/File:Burlingame_Avenue,_Burlingame,_California,_September_2002.jpg" },
      { src: "images/d11-washpark.webp", cap: "워싱턴 파크", info: "https://www.google.com/maps/search/?api=1&query=Washington+Park%2C+Burlingame" }
    ] }
  ]
};
