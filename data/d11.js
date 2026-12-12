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
    { t: "16:30", title: "산타클라라로 출발", desc: "벌링게임에서 약 30–40km · 퇴근 시간이라 40–60분 잡아요 · 아빠가 써니베일에서 바로 오면 10–15분" },
    { t: "17:30–18:00", title: "온이 엘림 어린이집 방문", desc: "Elim Family Daycare · 3049 Harding Ave, Santa Clara · 집 앞 길가나 진입로에 편하게 세우고, 도착하면 벨을 눌러요(원장님이 나와요) · 프로그램과 환경 안내", fixed: true, link: ["길찾기", "https://www.google.com/maps/dir/?api=1&destination=3049+Harding+Ave%2C+Santa+Clara%2C+CA+95051"] },
    { t: "18:00 이후", title: "숙소로 돌아가 저녁·휴식", desc: "벌링게임까지 약 40–50분 · 다음 날 외출 준비" }
  ],
  sections: [
    { type: "parking", label: "주차", lots: [{ g: "엘림 어린이집", k: "가까운 곳 · 무료", n: "집 앞 길가 또는 진입로(driveway)", fee: "무료", d: "원장님 안내: 둘 중 편한 곳에 세우면 돼요", q: "3049 Harding Ave, Santa Clara, CA 95051" }], text: ["낮에는 숙소 주차장을 써요. 업무 방문지 주차는 예약 안내를 확인해요."] },
    { type: "prep", label: "준비·주의", cards: [
      { n: "준비물", items: [
        ["카시트", "다음 날 쓸 카시트를 미리 차에 달아 둬요."],
        ["다음 날 차", "물, 간식, 멀미약, 휴지, 비닐봉지를 차에 둘 작은 가방 하나에 모아요."],
        ["헨리 코웰", "집에서 끝낸 주니어 레인저 책자를 챙겨요."] ] },
      { n: "주의", items: [
        ["일정", "이날은 숙소에서 쉬는 게 기본이에요."],
        ["업무 방문", "방문 주소와 주차는 출발 전에 확인해요."],
        ["엘림 방문 시간", "초대장이 한국 시간으로 1/12 오전 10:30으로 보일 수 있지만, 현지 시간은 1/11(월) 17:30–18:00이에요."],
        ["시차", "오후에 많이 졸려요. 낮잠은 짧게 자야 밤에 잘 자요."] ] } ], text: [] },
    { type: "photos", label: "사진", items: [
      { src: "images/p-burlave.webp", cap: "벌링게임 애비뉴", info: "https://en.wikipedia.org/wiki/Burlingame,_California", url: "https://commons.wikimedia.org/wiki/File:Burlingame_Avenue,_Burlingame,_California,_September_2002.jpg" },
      { src: "images/d11-washpark.webp", cap: "워싱턴 파크", info: "https://www.google.com/maps/search/?api=1&query=Washington+Park%2C+Burlingame" }
    ] }
  ]
};
