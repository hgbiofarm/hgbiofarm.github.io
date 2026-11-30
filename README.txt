한결바이오팜 공식 홈페이지 — 국문/영문 통합 배포 패키지
Hangyeol Biofarm — Bilingual Website Package (KOR / ENG)

폴더 구조 / Structure
  index.html            국문 메인 (Korean)   — 상단 속보 띠와 헤더 우측의 KOR | ENG 스위처
  en/index.html         영문 메인 (English)  — 이미지·폰트는 ../assets 공유
  assets/images/        사진·OG 이미지 + 공식 로고 PNG
                        (logo-horizontal / logo-horizontal-white / logo-symbol / logo-symbol-white /
                         favicon-16·32·48 / apple-touch-icon)
  favicon.ico           파비콘 (공식 로고 심볼 16·32·48 멀티사이즈)
  assets/fonts/         Inter 웹폰트 (영문, 로컬 내장)
  assets/js/videos-data.js   뉴스 동영상 목록 (여기만 고치면 됩니다)
  assets/js/videos.js        뉴스 동영상 화면 렌더러 (수정 불필요)
  videos/                직접 올리는 동영상 파일(MP4/WebM) 보관 폴더
  README.txt

배포 방법 / How to deploy
  1. 이 폴더의 내용 전체를 웹 호스팅의 루트(도메인 루트)에 업로드합니다.
     Upload the contents of this folder to your web root.
  2. 그러면 두 주소가 자동으로 상호 연동됩니다.
     The two URLs are linked automatically:
        https://도메인/      -> 국문 (index.html)
        https://도메인/en/   -> 영문 (en/index.html)
  3. 별도 서버 설정 없이 동작합니다. (정적 호스팅 / 카페24 / 가비아 등 모두 가능)
     No server configuration is required; plain static hosting is enough.

뉴스 동영상 올리는 법 / How to add news videos
  영상은 index.html 을 열지 않고, 목록 파일 assets/js/videos-data.js 의 [ ] 안에
  항목 한 줄만 추가하면 국문·영문 페이지에 자동으로 나타납니다.
  (맨 위 항목 = 큰 대표 영상, 나머지 = 카드. 목록이 비어 있으면 '등록된 뉴스 영상 준비 중' 안내가 보입니다.)

  ▶ 방법 1 — 유튜브 링크 (권장, 파일 용량 걱정 없음)
    {
      type: 'youtube',
      url: 'https://www.youtube.com/watch?v=영상ID',     // youtu.be/…, /shorts/… 링크도 그대로 OK
      title: '한결바이오팜 강내한성 양파 종자, 중앙아시아 수출길 열다',
      titleEn: 'Hangyeol Biofarm Winter-Hardy Onion Seed Reaches Central Asia',
      desc: '강원일보·한스경제 보도 영상 (2026.10.28)',
      descEn: 'Press coverage by Gangwon Ilbo and Hans Economy (Oct 28, 2026)',
      date: '2026.10.28',
      category: '언론보도',
      categoryEn: 'Press'
    },

  ▶ 방법 2 — 직접 올리는 MP4 파일
    ① videos/ 폴더에 파일을 올립니다. (예: videos/2026-harvest.mp4)
       GitHub 웹사이트에서 videos 폴더 → Add file → Upload files 로 올리면 됩니다.
       · 영상은 1개 100MB 이하, 1080p 이하 H.264 MP4 를 권장합니다.
         (GitHub 저장소는 파일 1개 100MB, 저장소 전체 1GB 를 넘으면 푸시가 거부됩니다.)
       · 100MB 가 넘는 영상은 유튜브에 올린 뒤 방법 1(유튜브 링크)로 등록하세요.
    ② 같은 형식으로 항목을 추가합니다.
    {
      type: 'file',
      src: 'videos/2026-harvest.mp4',
      thumb: 'assets/images/og-preview.jpg',    // (선택) 카드 썸네일 — 생략하면 기본 현장 사진
      title: '철원 계약재배 양파 수확 현장',
      titleEn: 'Onion Harvest at a Cheorwon Contract Farm',
      desc: '2026년 가을 수확 기록',
      descEn: 'Autumn 2026 harvest',
      date: '2026.11.10',
      category: '현장기록',
      categoryEn: 'Field'
    },

  · 공통 규칙
    - 국문 페이지는 title/desc/category, 영문 페이지는 titleEn/descEn/categoryEn 을 씁니다.
      영문 값을 비워 두면 국문 값이 그대로 표시됩니다.
    - date 는 '2026.11.30' 또는 '2026-11-30' 모두 가능합니다.
    - 유튜브 영상은 클릭하면 16:9 팝업 플레이어로, MP4 는 카드 안에서 바로 재생됩니다.
    - 유튜브 썸네일은 자동으로 불러오고, thumb 를 적으면 그 이미지를 사용합니다.
    - 항목 끝의 쉼표(,)를 빠뜨리면 목록이 표시되지 않으니 주의하세요.
    - 저장 후 GitHub 에 반영(commit & push)하면 1~2분 안에 홈페이지에 적용됩니다.

문의 폼 / Inquiry form
  · 국문·영문 B2B 문의 폼은 FormSubmit(https://formsubmit.co)을 통해 info@hgbiofarm.co.kr 로 접수됩니다.
    Both B2B inquiry forms deliver email to info@hgbiofarm.co.kr through FormSubmit.
  · 사이트를 실제 도메인에 올린 뒤 첫 번째 테스트 문의를 보내면, FormSubmit 이 info@hgbiofarm.co.kr 로
    'Activate Form' 확인 메일을 한 번 보냅니다. 그 메일의 확인 링크를 한 번만 누르면 이후 모든 문의가
    정상적으로 전달됩니다. (확인 전에는 메일이 전달되지 않습니다.)
    After the site is live, submit one test inquiry: FormSubmit sends a one-time activation email to
    info@hgbiofarm.co.kr. Click the link in that email once and every later inquiry is delivered.
    Nothing is delivered until that link is clicked.
  · 자바스크립트가 꺼져 있어도 일반 POST 전송으로 접수됩니다.
    Works as a normal POST submission even with JavaScript disabled.

참고 / Notes
  · 모든 이미지와 폰트가 로컬에 포함되어 오프라인에서도 깨지지 않습니다.
    All images and fonts are local, so nothing breaks offline.
  · 문의 / Contact: info@hgbiofarm.co.kr  |  +82 33 818 1108
