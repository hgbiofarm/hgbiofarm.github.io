/* ==========================================================================
   한결바이오팜 뉴스 동영상 목록  |  Hangyeol Biofarm — News Video List
   --------------------------------------------------------------------------
   ★ 영상을 올리려면 이 파일의 [ ] 안에 아래 형식으로 한 줄(객체)만 추가하면 됩니다.
     To add a video, add one object inside the [ ] below.

   예시 1) 유튜브 링크로 올리기
     {
       type: 'youtube',
       url: 'https://www.youtube.com/watch?v=ABCDEFGHIJK',   // youtu.be, shorts/ 링크도 그대로 OK
       title: '한결바이오팜 강내한성 양파 종자, 중앙아시아 수출길 열다',
       titleEn: 'Hangyeol Biofarm Winter-Hardy Onion Seed Reaches Central Asia',
       desc: '강원일보·한스경제 보도 영상 (2026.10.28)',
       descEn: 'Press coverage by Gangwon Ilbo and Hans Economy (Oct 28, 2026)',
       date: '2026.10.28',
       category: '언론보도',
       categoryEn: 'Press'
     },

   예시 2) MP4 파일로 올리기
     {
       type: 'file',
       src: 'videos/2026-harvest.mp4',        // videos/ 폴더에 파일을 올리고 경로만 적습니다.
       thumb: 'assets/images/farm_main.jpg',   // (선택) 카드 썸네일 — 생략하면 기본 현장 사진
       title: '철원 계약재배 양파 수확 현장',
       titleEn: 'Onion Harvest at a Cheorwon Contract Farm',
       desc: '2026년 가을 수확 기록',
       descEn: 'Autumn 2026 harvest',
       date: '2026.11.10',
       category: '현장기록',
       categoryEn: 'Field'
     },

   ▶ 맨 위 항목이 '대표 영상'(큰 화면)으로, 나머지는 카드로 표시됩니다.
     The first item becomes the large featured player; the rest appear as cards.
   ▶ 국문 페이지는 title/desc/category, 영문 페이지는 titleEn/descEn/categoryEn 을 씁니다.
     (영문 값이 없으면 국문 값이 그대로 표시됩니다.)
   ▶ 항목을 모두 지우면 [등록된 뉴스 영상 준비 중] 안내 화면이 그대로 보입니다.
   ========================================================================== */

window.HGFB_VIDEOS = [
  {
    type: 'file',
    src: 'videos/hangyeol-documentary-2026.mp4',
    thumb: 'assets/images/doc-thumb.jpg',
    title: '[다큐멘터리] 영하 30℃의 약속 — 대한민국 양파의 내일을 심다 (3분)',
    titleEn: '[Documentary] Promise of -30℃ — Planting Tomorrow\'s Korean Onions (3 min)',
    desc: '한결바이오팜 공식 다큐멘터리 — 중국산 양파·기후 변화 속 대한민국 양파 산업의 현실과 강원도 철원·대관령의 강내한성 양파, 그리고 한결바이오팜이 심는 내일을 담은 3분 영상 (2026.12.15)',
    descEn: 'Hangyeol Biofarm official documentary — a 3-minute film on the Korean onion industry, the winter-hardy onions of Cheorwon and Daegwallyeong, and the tomorrow Hangyeol Biofarm is planting (Dec 15, 2026)',
    date: '2026.12.15',
    duration: '3:00',
    category: '다큐멘터리',
    categoryEn: 'Documentary'
  }
];
