const place = {
  "India Gate": "인디아 게이트",
  "Rashtrapati Bhavan": "인도 대통령 관저",
  "Qutub Minar": "쿠트브 미나르",
  "Lotus Temple": "연꽃 사원",
  "Akshardham": "악샤르담 사원",
  "Red Fort": "붉은 요새",
  "Jama Masjid": "자마 마스지드",
  "Humayun's Tomb": "후마윤의 무덤",
  "Parliament": "국회의사당",
  "Connaught Place": "코노트 플레이스",
  "JLN Stadium": "자와할랄 네루 경기장",
  "Signature Bridge": "시그니처 브리지",
  "Civic Centre": "시빅 센터",
  "IGI Terminal 3": "인디라 간디 공항 3터미널",
  "ATC Tower": "관제탑"
};
export const warningKo = {
  "PULL UP": "기수를 올리세요",
  "STALL": "실속",
  "OVERSPEED": "과속",
  "LOW FUEL": "연료 부족"
};
export const crashKo = {
  "Gear collapsed: touchdown was too hard": "착지 충격으로 착륙장치가 파손됐어요",
  "You hit the ground": "지면에 충돌했어요"
};
export const landmarkKo = (name) => place[name] ?? name;
