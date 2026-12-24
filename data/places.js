/* 여행 전체 장소와 해안선. 같은 장소는 모든 날짜에서 같은 이름을 쓴다.
   ll = [위도, 경도] · side = 지도 이름표 위치(e/w/n/s) */
window.TRIP = window.TRIP || {};
TRIP.places = {
  // 베이 지역
  sfo:        { name: "SFO 공항", en: "SFO", ll: [37.6152, -122.3900] },
  mtnview: { name: "마운틴뷰", en: "Mountain View", ll: [37.3755, -122.0790], side: "e" },
  mugizomv: { name: "Udon Mugizo", en: "Udon Mugizo Mountain View", ll: [37.3943, -122.0786], side: "e" },
  moobongri: { name: "무봉리 순댓국", en: "Moobongri Soondae", ll: [36.1310, -115.2085], side: "w" },
  phobeyond: { name: "Pho & Beyond", en: "Pho & Beyond", ll: [36.1255, -115.2085], side: "w" },
  burlingame: { name: "벌링게임", en: "Burlingame", ll: [37.5779, -122.3481], side: "e" },
  henrycowell:{ name: "헨리 코웰", full: "헨리 코웰 레드우드 주립공원", en: "Henry Cowell Redwoods SP", ll: [37.0400, -122.0631], side: "w" },
  roaringcamp:{ name: "로어링 캠프", en: "Roaring Camp Railroads", ll: [37.0410, -122.0560], side: "e" },
  felton:     { name: "펠턴", en: "Felton", ll: [37.0518, -122.0731], side: "n" },
  losbanos:   { name: "로스바뇨스", en: "Los Banos", ll: [37.0583, -120.8499], side: "n" },
  kettleman:  { name: "케틀먼 시티", en: "Kettleman City", ll: [36.0083, -119.9618], side: "e" },
  bakersfield:{ name: "베이커즈필드", en: "Bakersfield", ll: [35.3733, -119.0187], side: "s" },
  // 모하비·라스베이거스
  tehachapi:  { name: "테하차피 루프", en: "Tehachapi Loop", ll: [35.2009, -118.5380], side: "s" },
  calico:     { name: "캘리코", en: "Calico Ghost Town", ll: [34.9486, -116.8647], side: "s" },
  baker:      { name: "베이커", en: "Baker", ll: [35.2656, -116.0744], side: "w" },
  sevenmagic: { name: "세븐 매직 마운틴스", en: "Seven Magic Mountains", ll: [35.8385, -115.2715], side: "w" },
  palazzo:    { name: "팔라조", en: "The Palazzo", ll: [36.1240, -115.1680], side: "e" },
  fashionshow:{ name: "패션쇼 몰", en: "Fashion Show Las Vegas", ll: [36.1276, -115.1700], side: "w" },
  bellagio:   { name: "벨라지오", en: "Bellagio", ll: [36.1126, -115.1767], side: "w" },
  hoover:     { name: "후버댐", en: "Hoover Dam", ll: [36.0160, -114.7377], side: "s" },
  lakemeadvc: { name: "미드호 방문자센터", en: "Lake Mead Visitor Center", ll: [36.0130, -114.7990], side: "s" },
  venetian:   { name: "베네시안", en: "The Venetian", ll: [36.1212, -115.1697], side: "e" },
  // 데스밸리
  pahrump:    { name: "파럼프", en: "Pahrump", ll: [36.2083, -115.9839], side: "s" },
  ashmeadows: { name: "애시 메도스", full: "애시 메도스 오아시스", en: "Ash Meadows NWR", ll: [36.4240, -116.3220], side: "n" },
  dantes:     { name: "단테스 뷰", en: "Dantes View", ll: [36.2203, -116.7258], side: "e" },
  zabriskie:  { name: "자브리스키 포인트", en: "Zabriskie Point", ll: [36.4204, -116.8102], side: "e" },
  furnace:    { name: "퍼니스 크릭", en: "Furnace Creek", ll: [36.457, -116.866], side: "w" },
  badwater:   { name: "배드워터", full: "배드워터 소금평원", en: "Badwater Basin", ll: [36.2297, -116.7672], side: "e" },
  natbridge:  { name: "내추럴 브리지", en: "Natural Bridge", ll: [36.2822, -116.7713], side: "e" },
  palette:    { name: "아티스트 팔레트", en: "Artists Palette", ll: [36.3646, -116.8077], side: "e" },
  mesquite:   { name: "메스키트 모래언덕", en: "Mesquite Flat Sand Dunes", ll: [36.6066, -117.1162], side: "e" },
  // 1/17
  crowley:   { name: "파더 크롤리 전망대", en: "Father Crowley Vista Point", ll: [36.355, -117.556], side: "n" },
  lonepine:  { name: "론파인", en: "Lone Pine", ll: [36.606, -118.063], side: "e" },
  alabama:   { name: "앨라배마 힐스", en: "Alabama Hills", ll: [36.598, -118.112], kind: "주차·조망", side: "e" },
  whitney:   { name: "휘트니산", en: "Mt. Whitney", ll: [36.5785, -118.2923], kind: "조망 대상" },
  trona:     { name: "트로나", en: "Trona", ll: [35.763, -117.372], side: "e" },
  ridgecrest:{ name: "리지크레스트", en: "Ridgecrest", ll: [35.622, -117.671], side: "w" },
  redrock:   { name: "레드록 캐니언", full: "레드록 캐니언 주립공원", en: "Red Rock Canyon SP", ll: [35.373, -117.993], side: "w" },
  mojave:    { name: "모하비", en: "Mojave", ll: [35.052, -118.174], kind: "휴식(필요시)", side: "w" },
  la:        { name: "LA", en: "Los Angeles", ll: [34.052, -118.244], side: "e" },
  // LA
  getty:     { name: "게티 센터", en: "Getty Center", ll: [34.0780, -118.4741], side: "s" },
  santamonica: { name: "샌타모니카 부두", en: "Santa Monica Pier", ll: [34.0086, -118.4986], side: "n" },
  griffith:  { name: "그리피스 천문대", en: "Griffith Observatory", ll: [34.1184, -118.3004], side: "s" },
  // 해안
  stearns:   { name: "스턴스 워프", en: "Stearns Wharf", ll: [34.4100, -119.6857], side: "e" },
  stanford:{ name: "스탠퍼드 대학교", en: "Stanford University Main Quad", ll: [37.4274, -122.1697], side: "w" },
  pismo:{ name: "피스모 제왕나비 숲", en: "Pismo State Beach Monarch Butterfly Grove", ll: [35.1293, -120.6316], side: "w" },
  santamaria:{ name: "샌타마리아", en: "Santa Maria", ll: [34.9530, -120.4357], side: "e" },
  esealvc:   { name: "코끼리물범 방문자센터", en: "Friends of the Elephant Seal VC", ll: [35.6440, -121.1900], side: "e" },
  esealbeach:{ name: "코끼리물범 해변", en: "Elephant Seal Vista Point", ll: [35.6627, -121.2575], side: "w" },
  pasorobles:{ name: "파소로블스", en: "Paso Robles", ll: [35.6264, -120.6910], side: "e" },
  kingcity:  { name: "킹시티", en: "King City", ll: [36.2127, -121.1260], kind: "선택 휴식", side: "e" },
  monterey:  { name: "몬터레이", en: "Monterey", ll: [36.6002, -121.8947], side: "e" },
  aquarium:  { name: "몬터레이 수족관", en: "Monterey Bay Aquarium", ll: [36.6182, -121.9017], side: "e" },
  carmel:    { name: "카멜 마을", en: "Carmel-by-the-Sea", ll: [36.5552, -121.9226], side: "e" },
  carmelbeach:{ name: "카멜 비치", en: "Carmel Beach", ll: [36.5541, -121.9292], side: "w" },
  gilroy:    { name: "길로이", en: "Gilroy", ll: [37.0058, -121.5683], side: "e" },
  paloalto:  { name: "팔로알토", en: "Palo Alto", ll: [37.4419, -122.1430], side: "w" },
  expopark:  { name: "엑스포지션 파크", full: "엑스포지션 파크 · 자연사박물관·사이언스 센터", en: "Exposition Park", ll: [34.0161, -118.2875], side: "w" },
  academy:   { name: "과학 아카데미", en: "California Academy of Sciences", ll: [37.7699, -122.4661], side: "w" },
  cablecarmus:{ name: "케이블카 박물관", en: "Cable Car Museum", ll: [37.7946, -122.4115], side: "e" },
  vanness:   { name: "밴네스 종점", en: "California St & Van Ness Ave", ll: [37.7903, -122.4224], side: "n" },
  japantown: { name: "재팬타운", en: "Japantown", ll: [37.7853, -122.4294], side: "s" },
  maritimevc:{ name: "해양역사공원 방문자센터", en: "SF Maritime NHP Visitor Center", ll: [37.8077, -122.4205], side: "w" },
  explora:   { name: "익스플로라토리움", en: "Exploratorium", ll: [37.8017, -122.3973], side: "e" },
  wfgarage:  { name: "워터프런트 주차장", en: "Waterfront Plaza Garage", ll: [37.8053, -122.4076], side: "e" },
  pier39:    { name: "피어 39", en: "Pier 39", ll: [37.8087, -122.4098], side: "n" },
  losaltos:  { name: "로스알토스", en: "Los Altos", ll: [37.3685, -122.0976], side: "s" },
  losaltosdt:{ name: "로스알토스 다운타운", en: "Downtown Los Altos", ll: [37.3794, -122.1141], side: "w" },
  google:    { name: "구글 방문자센터", en: "Google Visitor Experience", ll: [37.4114, -122.0772], side: "e" },
  fitzgerald:{ name: "피츠제럴드", full: "피츠제럴드 해양보호구역", en: "Fitzgerald Marine Reserve", ll: [37.5226, -122.5153], side: "e" },
  surfers:   { name: "서퍼스 비치", en: "Surfer's Beach", ll: [37.4941, -122.4703], side: "e" },
  pillarpoint:{ name: "필러 포인트 항구", en: "Pillar Point Harbor", ll: [37.5020, -122.4820], side: "w" }
};
/* 해안선(북→남, 대략). 바다 다각형은 이 선과 서쪽 바깥 모서리로 만든다. */
TRIP.geo = {
  coast: [[38.30,-123.05],[37.99,-123.02],[37.90,-122.70],[37.81,-122.48],[37.78,-122.51],[37.71,-122.50],[37.62,-122.49],[37.52,-122.52],[37.50,-122.48],[37.46,-122.44],[37.33,-122.40],[37.25,-122.41],[37.11,-122.33],[37.01,-122.20],[36.96,-122.06],[36.96,-122.02],[36.97,-121.95],[36.90,-121.83],[36.80,-121.79],[36.70,-121.81],[36.62,-121.86],[36.62,-121.90],[36.64,-121.94],[36.58,-121.97],[36.55,-121.93],[36.50,-121.94],[36.40,-121.90],[36.27,-121.81],[36.10,-121.62],[35.95,-121.48],[35.80,-121.35],[35.67,-121.29],[35.64,-121.19],[35.56,-121.10],[35.45,-120.95],[35.37,-120.86],[35.27,-120.89],[35.18,-120.73],[35.14,-120.64],[34.90,-120.67],[34.75,-120.62],[34.58,-120.64],[34.45,-120.47],[34.46,-120.10],[34.41,-119.69],[34.39,-119.52],[34.27,-119.29],[34.15,-119.20],[34.09,-119.06],[34.03,-118.78],[34.01,-118.50],[33.90,-118.42],[33.76,-118.41],[33.72,-118.29],[33.75,-118.19],[33.60,-117.90]],
  bay: [[37.81,-122.48],[37.80,-122.39],[37.71,-122.38],[37.62,-122.37],[37.58,-122.30],[37.50,-122.22],[37.46,-122.12],[37.43,-122.04],[37.47,-121.98],[37.55,-122.10],[37.65,-122.17],[37.75,-122.23],[37.85,-122.31],[37.92,-122.38],[37.88,-122.45],[37.83,-122.47]]
};
TRIP.geo.sea = [...TRIP.geo.coast, [33.0, -117.0], [33.0, -125], [39, -125], [39, -123.05]];
