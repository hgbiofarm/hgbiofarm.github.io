이 폴더는 홈페이지에 직접 올리는 뉴스 동영상(MP4 · WebM)을 두는 곳입니다.
This folder holds news videos (MP4 / WebM) that are played directly on the website.

1) 영상 파일을 이 폴더에 올립니다. (예: videos/2026-harvest.mp4)
   Upload the video file here.  (e.g. videos/2026-harvest.mp4)

2) assets/js/videos-data.js 의 [ ] 안에 아래 항목을 추가합니다.
   Add the entry below inside [ ] in assets/js/videos-data.js.

   {
     type: 'file',
     src: 'videos/2026-harvest.mp4',
     title: '철원 계약재배 양파 수확 현장',
     titleEn: 'Onion Harvest at a Cheorwon Contract Farm',
     desc: '2026년 가을 수확 기록',
     descEn: 'Autumn 2026 harvest',
     date: '2026.11.10',
     category: '현장기록',
     categoryEn: 'Field'
   }

· 영상 1개 100MB 이하, 1080p 이하 H.264 MP4 를 권장합니다.
  (GitHub 저장소는 파일 1개 100MB, 저장소 전체 1GB 를 넘으면 푸시가 거부됩니다.)
  100MB 가 넘는 영상은 유튜브에 올린 뒤 링크(type: 'youtube')로 등록하세요.
· 용량이 큰 영상은 이 폴더에 쌓지 말고 유튜브 링크 등록을 사용하세요.
  For large videos, prefer the YouTube link method instead of storing files here.
