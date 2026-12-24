/* DAY 11 · 1/20 · LA → 샌타바버라 씨 센터 → 코끼리물범 해변 → 몬터레이 */
TRIP.days.d20 = {
  id: "d20", no: 11, date: "2027-01-20", dow: "수요일", city: "몬터레이", title: "LA → 샌타바버라 → 코끼리물범 해변 → 몬터레이",
  cover: { src: "images/v-eseal.webp", alt: "피에드라스 블랑카스의 코끼리물범", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/VC_MarineSanctuaries_Module7_PiedrasBlancas_Stock_RM_513055971_1280x640.jpg", info: "https://elephantseal.org/" },
  rows: [
    { t: "07:30", title: "기상·조식", desc: "체크아웃" },
    { t: "08:15", place: "la", title: "LA 출발", desc: "스턴스 워프까지 운전 약 2시간 30분 예상" },
    { t: "10:45", q: "목표", place: "stearns", title: "스턴스 워프 도착", desc: "부두 주차" },
    { t: "10:50–11:40", title: "샌타바버라 씨 센터", desc: "Wet Deck 우선: 직원과 함께 부두 아래 바닷물을 떠서 작은 생물을 찾아요 · 해설사와 작은 상어·터치풀(불가사리·말미잘·해삼) 만지기 · 위층 수족관에 해마·문어 · 모두 입장료에 포함, 예약 없음 · 바다 상태가 나쁘면 채집은 쉬어요 (씨 센터 답장)", booking: "seacenter" },
    { t: "11:45", title: "샌타바버라 출발", desc: "피스모 비치까지 약 1시간 35분 · 출발할 때 Splash Café에 온라인 주문(픽업 13:20 전후)" },
    { t: "13:20–13:35", place: "splash", title: "Splash Café 픽업", desc: "클램차우더 브레드볼 받기 · 가게 앞에 잠깐 세우고 받아요" },
    { t: "13:40–14:05", title: "점심 · 피스모 아울렛", desc: "Splash Café에서 차로 약 5분 · 충전하는 동안 포장해 온 점심을 먹어요" },
    { t: "14:10–14:25", place: "pismo", title: "피스모 제왕나비 숲", desc: "1월은 제왕나비가 유칼립투스 가지에 모여 매달려 있는 때예요. 요즘은 수가 줄어 수백 마리 정도이고 해마다 달라요. 해가 들면 날아올라요 · 입장 무료 · 주차 자리가 적어요" },
    { t: "15:25–15:35", place: "esealvc", desc: "무료 종이 활동책을 받아요(마지막 쪽이 수료증) · 늦어지면 방문자센터를 건너뛰고 해변으로 바로 가요.", mission: "eseal" },
    { t: "15:35–15:50", title: "관찰 해변으로 이동", desc: "해안 도로로 약 15분 예상" },
    { t: "15:50–17:10", place: "esealbeach", desc: "오늘의 최우선 · 1월 하순은 새끼가 가장 많이 태어나는 때라 갓 태어난 새끼를 볼 수 있어요. 16시 전 해설사 만나기 목표 · 해 질 무렵까지 넉넉히 봐요", booking: "eseal" },
    { t: "18:05–18:30", place: "pasorobles", title: "파소로블스 휴식", desc: "화장실 다녀오고 충전만 하고 바로 출발해요 · 이미 어두워서 공원은 들르지 않아요" },
    { t: "필요시", place: "kingcity", title: "킹시티", desc: "아이들 컨디션에 따라 선택 휴식" },
    { t: "20:30 전후", q: "예상", place: "monterey", title: "몬터레이 도착", desc: "체크인·숙소에서 저녁" }
  ],
  legs: [
    { from: "la", to: "stearns", mode: "운전", time: "약 2시간 30분", basis: "08:15 → 10:45" },
    { from: "stearns", to: "splash", mode: "운전", time: "약 1시간 35분", basis: "11:45 → 13:20" },
    { from: "splash", to: "pismo", mode: "운전", time: "약 5분", basis: "13:35 → 13:40" },
    { from: "pismo", to: "esealvc", mode: "운전", time: "약 1시간", basis: "14:25 → 15:25" },
    { from: "esealvc", to: "esealbeach", mode: "운전", time: "약 15분", basis: "15:35 → 15:50" },
    { from: "esealbeach", to: "pasorobles", mode: "운전", time: "약 55분", basis: "17:10 → 18:05 · CA-46" },
    { from: "pasorobles", to: "monterey", mode: "운전", time: "약 2시간", basis: "18:30 → 20:30 · US-101" }
  ],
  dir: "https://www.google.com/maps/dir/?api=1&origin=Los+Angeles+CA&destination=Monterey+CA&travelmode=driving&waypoints=Stearns+Wharf%7CSplash+Cafe+197+Pomeroy+Ave+Pismo+Beach%7CPismo+State+Beach+Monarch+Butterfly+Grove%7CFriends+of+the+Elephant+Seal+San+Simeon%7CElephant+Seal+Vista+Point%7CPaso+Robles+Downtown+City+Park",
  path: [[34.052,-118.244],[34.15,-118.60],[34.21,-119.04],[34.28,-119.29],[34.40,-119.55],[34.4100,-119.6857],[34.47,-120.10],[34.62,-120.19],[34.9530,-120.4357],[35.05,-120.58],[35.1390,-120.6418],[35.1293,-120.6316],[35.15,-120.63],[35.28,-120.66],[35.37,-120.85],[35.56,-121.10],[35.6440,-121.1900],[35.6627,-121.2575],[35.62,-121.15],[35.56,-121.08],[35.60,-120.95],[35.6264,-120.6910],[35.75,-120.70],[36.00,-120.92],[36.2127,-121.1260],[36.43,-121.32],[36.68,-121.65],[36.6002,-121.8947]],
  sections: [
    { type: "parking", label: "주차", lots: [{ g: "샌타바버라 스턴스 워프", k: "가까운 곳 · 무료", n: "스턴스 워프 주차장", fee: "처음 90분 무료 · 그 뒤 1시간에 $4", q: "Stearns Wharf Parking, Santa Barbara, CA" }, { g: "피스모 제왕나비 숲", k: "가까운 곳 · 무료", n: "나비 숲 입구 주변 주차", fee: "무료", d: "주차 자리가 적어요. 바로 옆 노스비치 캠핑장 안에는 세울 수 없어요", q: "Pismo State Beach Monarch Butterfly Grove, 400 S Dolliver St, Pismo Beach, CA" }, { g: "코끼리물범", k: "가까운 곳 · 무료", n: "코끼리물범 방문자센터 주차장", fee: "무료", q: "Friends of the Elephant Seal Visitor Center, 250 San Simeon Ave, San Simeon, CA" }, { g: "코끼리물범", k: "가까운 곳 · 무료", n: "코끼리물범 관찰 해변 주차장", fee: "무료", d: "화장실이 없어요", q: "Elephant Seal Vista Point, San Simeon, CA" }, { g: "파소로블스 휴식", k: "가까운 곳 · 무료", n: "시티 파크 주변 거리 주차", fee: "무료", d: "광장 주변 주차 표지판을 보고 세워요", q: "Downtown City Park, Paso Robles, CA" }] },
    { type: "meals", label: "식사", groups: [
      { tag: "점심", detail: "13:20 픽업 · 피스모 비치", label: "확정", items: [
        { name: "Splash Café Pismo Beach", how: "포장 주문", pre: true, photo: "images/food-splash.webp", alt: "Splash Café 클램차우더", meta: "피스모 비치 · 197 Pomeroy Ave · 클램차우더 · 매일 09:00부터", desc: ["클램차우더 컵 $8.95, 볼 $12.95, 브레드볼 $14.95"], rec: "클램차우더 브레드볼", kidsRec: "그릴드 치즈 $6.50, 핫도그 $6.95, 치킨 스트립 $11.45", menu: "https://www.splashcafe.com/menu/",
          map: "https://www.google.com/maps/dir/?api=1&destination=Splash+Cafe+197+Pomeroy+Ave+Pismo+Beach+CA",
          order: "https://order.toasttab.com/online/splash-cafe-pismo-beach-197-pomeroy-st" }
      ] }
    ] },
    { type: "guide", label: "관람 안내", cards: [
      { n: "피스모 제왕나비 숲", items: [
        ["볼거리", "제왕나비는 겨울을 나려고 수천 km를 날아와요. 11월부터 2월까지 이 숲 유칼립투스 가지에 모여 매달려 있어요. 요즘은 수백 마리 정도로 줄었고 해마다 달라요."],
        ["아이와", "날개를 접고 붙어 있으면 갈색 마른 잎처럼 보여요. 나뭇가지에서 잎 덩어리를 찾아보면 그게 나비예요. 햇볕이 따뜻해지면 주황색 날개를 펴고 날아올라요."],
        ["동선", "숲 입구에서 나무 사이로 짧게 걸어 들어가요. 표지판 QR로 해설 영상을 볼 수 있어요."] ] },
      { n: "코끼리물범 해변", ko: ["북방코끼리물범", "https://ko.wikipedia.org/wiki/%EB%B6%81%EB%B0%A9%EC%BD%94%EB%81%BC%EB%A6%AC%EB%AC%BC%EB%B2%94"], items: [
        ["볼거리", "수컷은 코가 코끼리 코처럼 늘어져 있고 몸무게가 2톤 가까이 돼요. 1월에는 새끼를 낳는 때라 아기 물범이 많아요."],
        ["아이와", "물범이 모래를 등에 끼얹는 모습을 찾아봐요. 햇볕을 가리고 몸을 식히는 거예요. 물속에서는 1시간 넘게 숨을 참을 수 있어요."] ] },
      { n: "샌타바버라 씨 센터", items: [
        ["볼거리", "부두 끝 바다 위 건물이라 창밖이 바로 바다예요. 아래층 Wet Deck에서는 직원과 함께 부두 밑 바닷물을 떠서 작은 생물을 찾고, 위층 수족관에는 큰 해마, 해바라기불가사리, 문어가 있어요."],
        ["아이와", "해설사가 도와주는 작은 상어 만지기와 터치풀(불가사리·말미잘·바다달팽이·해삼)은 나이 상관없이 할 수 있어요. 손가락 두 개로 살살 만져요."],
        ["연결", "오후에 볼 코끼리물범과 비교할 수 있게 바다사자·물범 이야기를 미리 해 두면 좋아요."] ] }
    ] },
    { type: "map", label: "지도",
      links: [["방문자센터 생략 · 관찰 해변으로 길찾기", "https://www.google.com/maps/dir/?api=1&origin=Pismo+State+Beach+Monarch+Butterfly+Groveorigin=Santa+Maria+CA&destination=Elephant+Seal+Vista+Pointdestination=Elephant+Seal+Vista+Point+San+Simeon+CA&travelmode=driving"], ["방문자센터·해변 위치", "https://elephantseal.org/locations/"]],
      original: { src: "images/d20-map-original.webp", alt: "LA → 스턴스 워프 → 피스모 나비 숲 → 방문자센터 → 관찰 해변 → 파소로블스 → 몬터레이" } },
    { type: "prep", label: "준비·주의", cards: [
      { n: "준비물", items: [
        ["관찰", "쌍안경이 있으면 코끼리물범 얼굴까지 보여요."],
        ["옷", "바닷가 바람이 차요. 겉옷과 모자를 챙겨요."],
        ["차", "긴 해안 운전이라 멀미약과 간식을 챙겨요."] ] },
      { n: "주의", items: [
        ["밤길", "몬터레이까지는 해안 1번 도로(빅서) 말고 101번 도로로 가요. 1번 도로는 밤에 어둡고 굽은 절벽길이에요."],
        ["코끼리물범", "관찰 데크와 울타리 밖에서만 봐요. 해변으로 내려가거나 가까이 가면 안 돼요."] ] } ], text: [],
      roads: { routes: [{ hw: ["US-101", "CA-1", "CA-46"] }] },
      links: [["도로 상태 · US-101·CA-1·46", "https://roads.dot.ca.gov/roadscell.php?roadnumber=101+1+46"], ["씨 센터 운영·요금", "https://www.sbnature.org/visit/hours"], ["어린이 활동", "https://elephantseal.org/kids-zone/"], ["코끼리물범 실시간 웹캠", "https://elephantseal.org/live-view/"]] },
    { type: "cost", label: "예상 비용", text: ["씨 센터 가족 4인 $60 예상(성인 $17×2, 어린이 $13×2). 코끼리물범 방문자센터·해변 관찰 무료. 부두 초과 주차·주유·식비 별도."] },
    { type: "photos", label: "사진", items: [
      { src: "images/p-stearns.webp", cap: "스턴스 워프", info: "https://en.wikipedia.org/wiki/Stearns_Wharf", url: "https://commons.wikimedia.org/wiki/File:Stearns_Wharf_-_Don_Ramey_Logan.jpg" },
      { src: "images/v-sbcoast.webp", cap: "샌타바버라 해안", info: "https://en.wikipedia.org/wiki/Santa_Barbara,_California", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/2026-09/VC_SantaBarbara_GettyImages_1798255429_1280x640.jpg" },
      { src: "images/d20-seacenter.webp", cap: "씨 센터 · Wet Deck", info: "https://www.sbnature.org/visit/exhibitions/94/wet-deck" },
      { src: "images/v-eseal.webp", cap: "코끼리물범 해변", info: "https://elephantseal.org/", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/VC_MarineSanctuaries_Module7_PiedrasBlancas_Stock_RM_513055971_1280x640.jpg" },
      { src: "images/v-sansimeon.webp", cap: "샌시미언 해안", info: "https://en.wikipedia.org/wiki/San_Simeon,_California", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/vc_sansimeon_st_rf_mnhmah_1280x640_0.jpg" },
      { src: "images/p-pblight.webp", cap: "피에드라스 블랑카스 등대", info: "https://en.wikipedia.org/wiki/Piedras_Blancas_Light_Station", url: "https://commons.wikimedia.org/wiki/File:Piedras_Blancas_Light_Station_(50598698206).jpg" },
      { src: "images/v-cannery.webp", cap: "몬터레이 캐너리 로", info: "https://en.wikipedia.org/wiki/Cannery_Row", url: "https://drupal-prod.visitcalifornia.com/sites/default/files/VCW_D_MontCarmel_t%26_Randolf%20Carmelo%20Trinidad_3832766412_89112a5bc5_o_1280x642.jpg" }
    ] }
  ],
  map: {
    bounds: { n: 36.75, s: 33.80, w: -122.45, e: -117.90 },
    terrain: [ { name: "", poly: TRIP.geo.sea, tone: "sea" } ],
    labels: [["태평양", 34.80, -121.30], ["샐리너스 밸리", 36.30, -120.85]],
    side: { esealvc: "w", esealbeach: "w", stearns: "s", la: "n", pasorobles: "e" }
  }
};
