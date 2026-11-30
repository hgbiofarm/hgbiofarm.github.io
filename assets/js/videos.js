/* ==========================================================================
   한결바이오팜 — 뉴스·홍보 영상 렌더러 (국문·영문 공용)
   Hangyeol Biofarm — News & Promo Video Renderer (shared by KOR / ENG pages)

   · 목록 데이터: assets/js/videos-data.js  (window.HGFB_VIDEOS)
   · 별도 서버·빌드 없이 file:// 로컬 열기와 GitHub Pages(/, /en/) 모두 동작합니다.
   · 목록이 비어 있으면 HTML에 미리 넣어 둔 '준비 중' 안내 화면을 그대로 둡니다.
   ========================================================================== */
(function () {
  'use strict';

  var BASE = (typeof window.HGFB_BASE === 'string') ? window.HGFB_BASE : '';
  var IS_EN = /^en/i.test(document.documentElement.lang || '');
  var DEFAULT_THUMB = 'assets/images/video-news-bg.jpg';

  function t(ko, en) { return IS_EN ? en : ko; }

  function asset(path) {
    if (!path) return '';
    if (/^(https?:)?\/\//i.test(path) || path.charAt(0) === '/') return path;
    return BASE + path;
  }

  function pick(item, key) {
    var ko = item[key];
    var en = item[key + 'En'];
    if (IS_EN) return (en && String(en).trim()) ? en : (ko || '');
    return (ko && String(ko).trim()) ? ko : (en || '');
  }

  /* 유튜브 주소에서 11자리 영상 ID 추출 (watch?v= / youtu.be/ / shorts/ / embed/ / live/) */
  function youtubeId(url) {
    if (!url) return '';
    var m = String(url).match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : '';
  }

  function thumbOf(item) {
    if (item.thumb) return asset(item.thumb);
    if (item.type === 'youtube') {
      var id = youtubeId(item.url);
      if (id) return 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
    }
    return asset(DEFAULT_THUMB);
  }

  function isValid(item) {
    if (!item || typeof item !== 'object') return false;
    if (item.type === 'youtube') return !!youtubeId(item.url);
    if (item.type === 'file') return !!(item.src && String(item.src).trim());
    return false;
  }

  var LIST = (Array.isArray(window.HGFB_VIDEOS) ? window.HGFB_VIDEOS : []).filter(isValid);

  var modal, modalFrame, modalClose, lastTrigger = null;

  function openModal(item, trigger) {
    if (!modal || !modalFrame) return;
    modalFrame.innerHTML = '';
    lastTrigger = trigger || null;

    if (item.type === 'file') {
      var v = document.createElement('video');
      v.src = asset(item.src);
      v.controls = true;
      v.autoplay = true;
      v.playsInline = true;
      v.preload = 'metadata';
      if (thumbOf(item)) v.poster = thumbOf(item);
      modalFrame.appendChild(v);
      var play = v.play();
      if (play && typeof play.catch === 'function') { play.catch(function () {}); }
    } else {
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + youtubeId(item.url) +
        '?autoplay=1&rel=0&playsinline=1';
      iframe.title = pick(item, 'title') || t('한결바이오팜 영상', 'Hangyeol Biofarm video');
      iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('frameborder', '0');
      modalFrame.appendChild(iframe);
    }

    modal.hidden = false;
    document.body.classList.add('video-modal-open');
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (modalFrame) modalFrame.innerHTML = '';   /* 재생 중지 */
    document.body.classList.remove('video-modal-open');
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    lastTrigger = null;
  }

  function wireModal() {
    modal = document.getElementById('videoModal');
    modalFrame = document.getElementById('videoModalFrame');
    modalClose = document.getElementById('videoModalClose');
    if (!modal) return;

    if (modalClose) modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });
  }

  /* 카드/대표 영상의 썸네일 + 재생 버튼 */
  function buildPoster(item, opts) {
    var wrap = document.createElement('div');
    wrap.className = opts.stage ? 'video-stage-media' : 'video-thumb';

    var img = document.createElement('img');
    img.src = thumbOf(item);
    img.alt = pick(item, 'title') || t('한결바이오팜 영상', 'Hangyeol Biofarm video');
    img.loading = opts.stage ? 'eager' : 'lazy';
    img.decoding = 'async';
    wrap.appendChild(img);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'video-play-btn';
    btn.setAttribute('aria-label', t('영상 재생', 'Play video') + ': ' + (pick(item, 'title') || ''));
    var badge = document.createElement('span');
    badge.className = opts.stage ? 'video-play-badge' : 'video-play-badge video-play-badge--sm';
    badge.setAttribute('aria-hidden', 'true');
    badge.innerHTML = '&#9654;';
    btn.appendChild(badge);
    btn.addEventListener('click', function () { openModal(item, btn); });
    wrap.appendChild(btn);

    if (item.duration && !opts.stage) {
      var dur = document.createElement('span');
      dur.className = 'video-duration';
      dur.textContent = item.duration;
      wrap.appendChild(dur);
    }
    return wrap;
  }

  function buildMeta(item) {
    var meta = document.createElement('div');
    meta.className = 'video-meta';
    var cat = pick(item, 'category');
    if (cat) {
      var c = document.createElement('span');
      c.className = 'video-cat';
      c.textContent = cat;
      meta.appendChild(c);
    }
    if (item.date) {
      var d = document.createElement('span');
      d.className = 'video-date';
      d.textContent = String(item.date).replace(/-/g, '.');
      meta.appendChild(d);
    }
    return meta;
  }

  function buildStage(item) {
    var stage = document.getElementById('videoStage');
    if (!stage) return;

    stage.innerHTML = '';
    stage.classList.remove('video-stage--empty');
    stage.classList.add('video-stage--player');

    var inner = document.createElement('div');
    inner.className = 'video-stage-player';

    if (item.type === 'file') {
      /* 직접 올린 MP4/WebM — 카드에서 바로 재생 */
      var v = document.createElement('video');
      v.className = 'video-stage-video';
      v.src = asset(item.src);
      v.controls = true;
      v.playsInline = true;
      v.preload = 'metadata';
      if (thumbOf(item)) v.poster = thumbOf(item);
      inner.appendChild(v);
    } else {
      inner.appendChild(buildPoster(item, { stage: true }));
    }

    var info = document.createElement('div');
    info.className = 'video-stage-info';
    var meta = buildMeta(item);
    meta.className = 'video-meta video-meta--stage';
    info.appendChild(meta);

    var h3 = document.createElement('h3');
    h3.textContent = pick(item, 'title');
    info.appendChild(h3);

    var desc = pick(item, 'desc');
    if (desc) {
      var p = document.createElement('p');
      p.textContent = desc;
      info.appendChild(p);
    }

    inner.appendChild(info);
    stage.appendChild(inner);
  }

  function buildCard(item) {
    var card = document.createElement('article');
    card.className = 'video-card';

    if (item.type === 'file') {
      /* MP4: 카드 안에서 바로 재생 */
      var v = document.createElement('video');
      v.className = 'video-card-video';
      v.src = asset(item.src);
      v.controls = true;
      v.playsInline = true;
      v.preload = 'metadata';
      if (thumbOf(item)) v.poster = thumbOf(item);
      card.appendChild(v);
    } else {
      card.appendChild(buildPoster(item, { stage: false }));
    }

    var body = document.createElement('div');
    body.className = 'video-card-body';
    body.appendChild(buildMeta(item));

    var h4 = document.createElement('h4');
    h4.className = 'video-title';
    h4.textContent = pick(item, 'title');
    body.appendChild(h4);

    var desc = pick(item, 'desc');
    if (desc) {
      var p = document.createElement('p');
      p.className = 'video-desc';
      p.textContent = desc;
      body.appendChild(p);
    }
    card.appendChild(body);
    return card;
  }

  function render() {
    wireModal();
    if (!LIST.length) return;      /* 등록된 영상이 없으면 '준비 중' 안내 화면 유지 */

    buildStage(LIST[0]);

    var grid = document.getElementById('videoGrid');
    var rest = LIST.slice(1);
    if (grid) {
      grid.innerHTML = '';
      if (!rest.length) {
        grid.hidden = true;
      } else {
        grid.classList.remove('video-grid--empty');
        rest.forEach(function (item) { grid.appendChild(buildCard(item)); });
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
