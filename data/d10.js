/* DAY 01 · 1/10 · SFO → 벌링게임 */
TRIP.days.d10 = {
  id: "d10", no: 1, date: "2027-01-10", dow: "일요일", city: "벌링게임", title: "SFO → 벌링게임",
  cover: { src: "images/p-sfoint.webp", alt: "샌프란시스코 국제공항 국제선 터미널", url: "https://commons.wikimedia.org/wiki/File:San_Francisco_International_Airport_-_April_2018_(0337).jpg", info: "https://en.wikipedia.org/wiki/San_Francisco_International_Airport" },
  rows: [
    { t: "14:30", title: "SFO 도착", desc: "대한항공 · 현지 시각", fixed: true, booking: "keIn" },
    { t: "14:30–16:30", title: "입국·수하물", desc: "입국심사와 캐리어 4개 수령" },
    { t: "16:30–17:00", title: "렌터카 센터로 이동", desc: "AirTrain 블루라인" },
    { t: "17:00–18:00", title: "렌터카 인수", desc: "예약서·차량 상태 확인 · 온이 카시트와 서빈 부스터 시트를 꼭 받아요. 2027년 1월부터 캘리포니아는 8–15살도 안전벨트가 몸에 맞지 않으면 부스터를 써야 해요" },
    { t: "18:00–18:30", title: "벌링게임 이동", desc: "호텔로 이동" },
    { t: "18:30–19:30", title: "체크인·숙소에서 저녁" },
    { t: "19:30 이후", title: "휴식", desc: "시차 적응" }
  ],
  sections: [
    { type: "parking", label: "주차", lots: [{ n: "SFO 렌터카 센터", fee: "주차비 없음", d: "공항에서 AirTrain 블루라인을 타고 가서 차를 받아요", q: "SFO Rental Car Center, 780 N McDonnell Rd, San Francisco, CA" }], text: ["벌링게임 숙소는 숙소 주차 이용."] },
    { type: "prep", label: "준비·주의", cards: [
      { n: "준비물", items: [
        ["기내 가방", "여권 4개, 운전면허증과 국제운전면허증, 렌터카 예약서를 한 파우치에 모아요."],
        ["아이들", "여벌 옷, 물티슈, 간식, 멀미약을 기내 가방에 넣어요."],
        ["옷", "1월 샌프란시스코 저녁은 쌀쌀해요. 겉옷을 캐리어가 아닌 기내 가방에 넣어요."],
        ["카시트", "렌터카 예약에 온이 카시트와 서빈 부스터 시트(키 130cm라 필요)가 들어 있는지 미리 확인해요."] ] },
      { n: "주의", items: [
        ["입국 지연", "입국이 늦어지면 저녁과 휴식 시간을 줄여요."],
        ["입국", "음식과 농산물은 입국할 때 모두 신고해요. 생과일·고기·씨앗은 대부분 반입이 안 돼요. 기내에서 받은 과일은 내리기 전에 먹거나 버려요."] ] } ], text: [] },
    { type: "photos", label: "사진", items: [
      { src: "images/p-sfoint.webp", cap: "SFO 국제선 터미널", info: "https://en.wikipedia.org/wiki/San_Francisco_International_Airport", url: "https://commons.wikimedia.org/wiki/File:San_Francisco_International_Airport_-_April_2018_(0337).jpg" },
      { src: "images/p-airtrain.webp", cap: "SFO AirTrain", info: "https://en.wikipedia.org/wiki/AirTrain_(San_Francisco_International_Airport)", url: "https://commons.wikimedia.org/wiki/File:AirTrain_nearing_West_Field_Road_station,_July_2018.JPG" },
      { src: "images/d10-rental.webp", cap: "SFO 렌터카 센터", info: "https://www.flysfo.com/passengers/ground-transportation/rental-cars" },
      { src: "images/p-burlave.webp", cap: "벌링게임 애비뉴", info: "https://en.wikipedia.org/wiki/Burlingame,_California", url: "https://commons.wikimedia.org/wiki/File:Burlingame_Avenue,_Burlingame,_California,_September_2002.jpg" },
      { src: "images/p-sfobay.webp", cap: "샌프란시스코만", info: "https://en.wikipedia.org/wiki/San_Francisco_Bay", url: "https://commons.wikimedia.org/wiki/File:Aerial_view_of_San_Mateo_bridge,_December_2018.JPG" }
    ] }
  ]
};
