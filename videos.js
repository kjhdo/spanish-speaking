/* 레벨별 추천 영상 (드라마·쇼·애니·뉴스 등). 여기에 항목을 넣으면 영상 탭 맨 위와 오늘의 추천에 바로 나온다.
   실제 재생을 확인한 영상만 넣는다. 구간(segments)은 실제 자막 시각이 있을 때만 넣고, 추정 시각은 넣지 않는다.
   형식:
   { id: "rec-영문이름", videoId: "유튜브 11자 id", title: "제목", channel: "채널", duration: "12분",
     levels: ["a1"], kind: "드라마", langTag: "ES 자막", summary: "한국어 한 줄 소개" } */
window.HABLA_DATA.picks = [
];
