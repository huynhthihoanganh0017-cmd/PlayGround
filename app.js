(() => {
  const $ = (selector) => document.querySelector(selector);
  const shell = $('#gameShell');
  const splash = $('#splash');
  const titleScreen = $('#titleScreen');
  const backdrop = $('#modalBackdrop');
  const dialog = $('#dialog');
  const toast = $('#toast');
  const SAVE_KEY = 'soul-of-karma-saves-v1';
  const PREF_KEY = 'soul-of-karma-options-v1';
  const defaults = {master: 70, bgm: 60, sfx: 80, brightness: 100, language: 'vi', fps: '60', size: 'windowed'};
  let prefs = {...defaults, ...readJSON(PREF_KEY, {})};
  let saves = readJSON(SAVE_KEY, {});
  let toastTimer;
  let pauseWasOpen = false;
  let currentChapter = 'Màn hình bắt đầu';
  let openingMusic;
  let openingMusicTimer;

  function getAudioLevel(kind) {
    const master = Math.max(0, Number(prefs.master ?? 70)) / 100;
    const value = kind === 'bgm' ? Number(prefs.bgm ?? 60) : Number(prefs.sfx ?? 80);
    return master * (Math.max(0, value) / 100);
  }

  function stopOpeningMusic() {
    clearTimeout(openingMusicTimer);
    if (openingMusic) {
      openingMusic.oscillators.forEach(({oscillator, gain}) => {
        gain.gain.cancelScheduledValues(openingMusic.context.currentTime);
        gain.gain.setTargetAtTime(0, openingMusic.context.currentTime, 0.08);
        oscillator.stop(openingMusic.context.currentTime + 0.35);
      });
      openingMusic = null;
    }
  }

  function playOpeningPiano() {
    if (openingMusic) return;
    if (!$('#soundButton').classList.contains('is-on')) return;

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    const context = new AudioContext();
    if (context.state === 'suspended') context.resume();

    const oscillators = [];
    const masterGain = context.createGain();
    masterGain.gain.value = getAudioLevel('bgm') * 0.11;
    masterGain.connect(context.destination);

    const pianoNotes = [55, 65.41, 73.42, 61.74];
    let noteIndex = 0;

    const strike = () => {
      if (openingMusic?.context !== context) return;
      const now = context.currentTime;
      const oscillator = context.createOscillator();
      const overtone = context.createOscillator();
      const gain = context.createGain();
      const overtoneGain = context.createGain();
      const filter = context.createBiquadFilter();

      oscillator.type = 'triangle';
      overtone.type = 'sine';
      oscillator.frequency.setValueAtTime(pianoNotes[noteIndex % pianoNotes.length], now);
      overtone.frequency.setValueAtTime(pianoNotes[noteIndex % pianoNotes.length] * 2.01, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(900, now);
      filter.Q.value = 0.7;

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.85, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);

      overtoneGain.gain.setValueAtTime(0.0001, now);
      overtoneGain.gain.exponentialRampToValueAtTime(0.16, now + 0.012);
      overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

      oscillator.connect(filter);
      overtone.connect(overtoneGain);
      overtoneGain.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      oscillator.start(now);
      overtone.start(now);
      oscillator.stop(now + 4.1);
      overtone.stop(now + 2.6);

      oscillators.push({oscillator, gain});
      noteIndex += 1;
      openingMusicTimer = window.setTimeout(strike, 5400);
    };

    openingMusic = {context, oscillators, masterGain};
    strike();
  }

  function getPlayerName() {
    return (localStorage.getItem('soul-player-name') || '').trim() || 'Lữ khách';
  }

  function readJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; }
  }
  function persistPrefs() { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); }
  function persistSaves() { localStorage.setItem(SAVE_KEY, JSON.stringify(saves)); updateContinue(); }
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }
  function openDialog(content) {
    dialog.innerHTML = content;
    backdrop.classList.remove('is-hidden');
    const close = dialog.querySelector('[data-close]');
    if (close) close.addEventListener('click', closeDialog);
    backdrop.addEventListener('click', backdropClose, {once: true});
  }
  function backdropClose(event) { if (event.target === backdrop) closeDialog(); }
  function closeDialog() {
    backdrop.classList.add('is-hidden');
    dialog.innerHTML = '';
    pauseWasOpen = false;
  }
  function nowString() { return new Date().toLocaleString(prefs.language === 'en' ? 'en-GB' : 'vi-VN', {dateStyle:'medium', timeStyle:'short'}); }
  function chapterStoryUnlocked() {
    return !!(window.isChapterStoryUnlocked && window.isChapterStoryUnlocked());
  }
  function updateChapterAccess() {
    const button = $('#chaptersButton');
    if (!button) return;
    const unlocked = chapterStoryUnlocked();
    const note = button.querySelector('.locked-note');
    if (note) {
      note.textContent = unlocked ? 'MỞ KHÓA' : 'KHÓA';
      note.classList.toggle('is-unlocked', unlocked);
    }
    button.classList.toggle('is-unlocked', unlocked);
    button.setAttribute('aria-label', unlocked ? 'Mở Chương - Story' : 'Chọn chương (đang khóa)');
  }
  function updateContinue() {
    const latest = Object.values(saves).sort((a,b) => b.updated - a.updated)[0];
    $('#continueNote').textContent = latest ? `${latest.name || 'NHÂN VẬT'} · ${latest.chapter}` : (prefs.language === 'en' ? 'NO SAVE DATA' : 'CHƯA CÓ DỮ LIỆU');
    $('#continueButton').classList.toggle('has-save', !!latest);
    updateChapterAccess();
  }
  function esc(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function slotsMarkup(mode) {
    return `<div class="slot-list">${Array.from({length:34}, (_, i) => {
      const num = String(i + 1).padStart(2, '0');
      const save = saves[i + 1];
      return `<button class="save-slot ${save ? '' : 'empty'}" data-slot="${i + 1}" data-mode="${mode}"><span class="slot-top"><span>${mode === 'save' ? 'LƯU TRÒ CHƠI' : 'DỮ LIỆU LƯU'} ${num}</span><span>${save ? '◆' : '—'}</span></span><span class="slot-meta">${save ? `${esc(save.chapter)} · ${esc(save.name || 'Nhân vật')}<br>${esc(save.date)}` : 'Ô trống · Chưa có dữ liệu'}</span></button>`;
    }).join('')}</div>`;
  }
  function dialogHeader(kicker, title) {
    return `<div class="dialog-head"><div><div class="dialog-kicker">${kicker}</div><h2 id="dialogTitle">${title}</h2></div><button class="dialog-close" data-close aria-label="Đóng">×</button></div>`;
  }
  function openSaves(mode = 'load') {
    const isSave = mode === 'save';
    openDialog(`${dialogHeader(isSave ? 'TIẾN TRÌNH' : 'HỒ SƠ HÀNH TRÌNH', isSave ? 'Lưu trò chơi' : 'Tải trò chơi')}
      <p class="dialog-copy">${isSave ? 'Chọn một trong 34 ô để ghi lại màn chương hiện tại và ngày giờ lưu.' : 'Chọn hồ sơ đã lưu để tiếp tục hành trình. Ô trống chưa có dữ liệu.'}</p>
      ${slotsMarkup(mode)}<div class="dialog-actions"><button class="dialog-button" data-close>Đóng</button></div>`);
    dialog.querySelectorAll('.save-slot').forEach(button => button.addEventListener('click', () => {
      const slot = Number(button.dataset.slot);
      if (button.dataset.mode === 'save') {
        saves[slot] = {name: getPlayerName(), chapter: currentChapter, date: nowString(), updated: Date.now()};
        persistSaves();
        showToast(`Đã lưu vào ô ${String(slot).padStart(2, '0')}`);
        openSaves('save');
      } else if (saves[slot]) {
        closeDialog();
        showToast(`Đã tải ${saves[slot].chapter} · ${saves[slot].name || 'Lữ khách'}`);
      } else {
        showToast(`Ô ${String(slot).padStart(2, '0')} đang trống`);
      }
    }));
  }
  function openSettings() {
    openDialog(`${dialogHeader('TÙY CHỈNH TRẢI NGHIỆM', prefs.language === 'en' ? 'Settings' : 'Cài đặt')}
      <div class="setting-row"><label class="setting-name" for="master">${prefs.language === 'en' ? 'Master volume' : 'Âm lượng tổng'}</label><input id="master" type="range" min="0" max="100" value="${prefs.master}"><span class="setting-value">${prefs.master}%</span></div>
      <div class="setting-row"><label class="setting-name" for="bgm">BGM</label><input id="bgm" type="range" min="0" max="100" value="${prefs.bgm}"><span class="setting-value">${prefs.bgm}%</span></div>
      <div class="setting-row"><label class="setting-name" for="sfx">SFX</label><input id="sfx" type="range" min="0" max="100" value="${prefs.sfx}"><span class="setting-value">${prefs.sfx}%</span></div>
      <div class="setting-row"><label class="setting-name" for="brightness">${prefs.language === 'en' ? 'Brightness' : 'Độ sáng'}</label><input id="brightness" type="range" min="60" max="140" value="${prefs.brightness}"><span class="setting-value">${prefs.brightness}%</span></div>
      <div class="setting-row select-row"><label class="setting-name" for="language">${prefs.language === 'en' ? 'Language' : 'Ngôn ngữ'}</label><select id="language"><option value="vi" ${prefs.language === 'vi' ? 'selected' : ''}>Tiếng Việt</option><option value="en" ${prefs.language === 'en' ? 'selected' : ''}>English</option></select></div>
      <div class="setting-row select-row"><label class="setting-name" for="size">${prefs.language === 'en' ? 'Screen size' : 'Kích cỡ màn hình'}</label><select id="size"><option value="windowed" ${prefs.size === 'windowed' ? 'selected' : ''}>${prefs.language === 'en' ? 'Windowed' : 'Cửa sổ'}</option><option value="fullscreen" ${prefs.size === 'fullscreen' ? 'selected' : ''}>Full Screen</option><option value="1280x720" ${prefs.size === '1280x720' ? 'selected' : ''}>1280 × 720</option><option value="1600x900" ${prefs.size === '1600x900' ? 'selected' : ''}>1600 × 900</option><option value="1920x1080" ${prefs.size === '1920x1080' ? 'selected' : ''}>1920 × 1080</option></select></div>
      <div class="setting-row select-row"><label class="setting-name" for="fps">FPS</label><select id="fps">${[30,60,80,90,120].map(v => `<option value="${v}" ${String(prefs.fps) === String(v) ? 'selected' : ''}>${v} FPS</option>`).join('')}</select></div>
      <div class="dialog-actions"><button class="dialog-button" id="settingsSave">${prefs.language === 'en' ? 'Save game' : 'Lưu trò chơi'}</button><button class="dialog-button primary" data-close>${prefs.language === 'en' ? 'Done' : 'Hoàn tất'}</button></div>`);
    ['master','bgm','sfx','brightness'].forEach(id => dialog.querySelector(`#${id}`).addEventListener('input', event => {
      prefs[id] = Number(event.target.value);
      event.target.nextElementSibling.textContent = `${prefs[id]}%`;
      if (id === 'brightness') shell.style.filter = `brightness(${prefs.brightness}%)`;
      if ((id === 'master' || id === 'bgm') && openingMusic) {
        openingMusic.masterGain.gain.setTargetAtTime(getAudioLevel('bgm') * 0.11, openingMusic.context.currentTime, 0.08);
      }
      persistPrefs();
    }));
    dialog.querySelector('#language').addEventListener('change', event => {
      prefs.language = event.target.value; persistPrefs();
      showToast(prefs.language === 'en' ? 'Language changed to English' : 'Đã chọn Tiếng Việt');
      openSettings();
    });
    dialog.querySelector('#fps').addEventListener('change', event => { prefs.fps = event.target.value; persistPrefs(); showToast(`Đã chọn ${prefs.fps} FPS`); });
    dialog.querySelector('#size').addEventListener('change', async event => {
      prefs.size = event.target.value; persistPrefs();
      if (prefs.size === 'fullscreen' && document.documentElement.requestFullscreen) {
        try { await document.documentElement.requestFullscreen(); } catch { showToast('Trình duyệt không cho phép chế độ toàn màn hình'); }
      } else if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
      showToast(prefs.size === 'fullscreen' ? 'Đã bật Full Screen' : `Đã chọn ${prefs.size}`);
    });
    dialog.querySelector('#settingsSave').addEventListener('click', () => { closeDialog(); openSaves('save'); });
  }
  function openGuide() {
    openDialog(`${dialogHeader('HƯỚNG DẪN ĐIỀU KHIỂN', 'Bước vào Milley Vall')}
      <div class="guide-grid"><article class="guide-card"><h3>PC · Bàn phím & chuột</h3>
        <div class="key-row"><span>Tiến / Lùi</span><span>W / S</span></div><div class="key-row"><span>Trái / Phải</span><span>A / D</span></div><div class="key-row"><span>Đi / Chạy</span><span>Shift</span></div><div class="key-row"><span>Tấn công</span><span>Chuột trái</span></div><div class="key-row"><span>Né tránh</span><span>Chuột phải</span></div><div class="key-row"><span>Phóng to / thu nhỏ</span><span>Con lăn chuột</span></div><div class="key-row"><span>Nhảy</span><span>Space</span></div><div class="key-row"><span>Xoay góc nhìn</span><span>Lắc / kéo chuột</span></div></article>
      <article class="guide-card"><h3>Mobile · Cảm ứng</h3><div class="mobile-note">Điều khiển kiểu game nhập vai hành động: joystick ảo bên trái để di chuyển, cụm nút cảm ứng bên phải cho thao tác, né tránh và tương tác. Vuốt màn hình để xoay góc nhìn.</div><div class="mobile-joystick">✥</div></article></div>
      <p class="dialog-copy" style="font-size:12px;margin-bottom:0">Bản dựng hiện tại tập trung vào màn hình mở đầu; điều khiển trong hành trình sẽ được triển khai ở bước tiếp theo.</p>
      <div class="dialog-actions"><button class="dialog-button primary" data-close>Đã hiểu</button></div>`);
  }
  function openMenu() {
    const chaptersUnlocked = chapterStoryUnlocked();
    openDialog(`${dialogHeader('MENU TRÒ CHƠI', 'Hành trình')}
      <div class="menu-dialog-actions"><button class="save-slot" data-menu="continue"><span class="slot-top"><span>Tiếp tục game</span><span>↗</span></span><span class="slot-meta">Quay lại hành trình hiện tại</span></button>
      <button class="save-slot" data-menu="replay"><span class="slot-top"><span>Chơi lại chương</span><span>↺</span></span><span class="slot-meta">Bắt đầu lại chương hiện tại từ đầu</span></button>
      <button class="save-slot" data-menu="save"><span class="slot-top"><span>Save game</span><span>▣</span></span><span class="slot-meta">34 ô lưu · tên chương và ngày giờ</span></button>
      <button class="save-slot" data-menu="settings"><span class="slot-top"><span>Cài đặt</span><span>⚙</span></span><span class="slot-meta">Âm thanh, ngôn ngữ, màn hình, FPS</span></button>
      <button class="save-slot" data-menu="title"><span class="slot-top"><span>Trở về màn hình bắt đầu</span><span>⌂</span></span><span class="slot-meta">Rời hành trình và quay lại màn hình chính</span></button>
      <button class="save-slot ${chaptersUnlocked ? '' : 'locked'}" data-menu="chapters"><span class="slot-top"><span>Chương - Story</span><span>${chaptersUnlocked ? '↗' : '🔒'}</span></span><span class="slot-meta">${chaptersUnlocked ? 'Thư viện chương & story đã mở khóa' : 'Đang khóa · Chưa mở khóa'}</span></button></div>
      <div class="dialog-actions"><button class="dialog-button primary" data-close>Đóng</button></div>`);
    dialog.querySelectorAll('[data-menu]').forEach(button => button.addEventListener('click', () => {
      const action = button.dataset.menu;
      if (action === 'settings') openSettings();
      else if (action === 'save') openSaves('save');
      else if (action === 'chapters') openChapters();
      else if (action === 'title') returnToTitle();
      else if (action === 'continue') {
        if (!$('#gameHud').classList.contains('is-hidden')) { closeDialog(); showToast('Tiếp tục hành trình'); }
        else continueGame();
      }
      else if (action === 'replay') replayChapter();
    }));
  }
  function openChapters() {
    if (chapterStoryUnlocked() && window.openChapterStoryHub) {
      closeDialog();
      window.openChapterStoryHub();
      return;
    }
    closeDialog();
    openDialog(`${dialogHeader('THƯ VIỆN CHƯƠNG', 'Chọn chương')}<div class="chapter-locked"><div class="lock-symbol">♙</div><p>Những cánh cửa vẫn đang khép kín.<br>Hoàn tất hành trình mới để mở khóa <strong>Chương - Story</strong>.</p><span class="dialog-kicker">CHƯA MỞ KHÓA</span></div><div class="dialog-actions"><button class="dialog-button primary" data-close>Quay lại</button></div>`);
  }
  function openPause() {
    pauseWasOpen = true;
    openDialog(`${dialogHeader('TIẾN TRÌNH ĐÃ TẠM DỪNG', 'Tạm dừng')}<p class="dialog-copy">Tạm dừng tiến trình và quản lý điểm lưu trước khi tiếp tục hành trình.</p>
      <div class="dialog-actions" style="justify-content:center;flex-wrap:wrap"><button class="dialog-button" id="pauseMenu">☰ Menu</button><button class="dialog-button" id="pauseSound">♫ ${$('#soundButton').classList.contains('is-on') ? 'Bật âm thanh' : 'Tắt âm thanh'}</button><button class="dialog-button primary" id="resumeButton">Ⅱ Tiếp tục</button></div>
      <div class="dialog-actions"><button class="dialog-button" id="pauseCheckpoint">Tải điểm lưu trước</button><button class="dialog-button" id="pauseSave">Lưu tiến trình</button></div>`);
    dialog.querySelector('#pauseMenu').addEventListener('click', openMenu);
    dialog.querySelector('#pauseSound').addEventListener('click', toggleSound);
    dialog.querySelector('#resumeButton').addEventListener('click', () => { closeDialog(); showToast('Đã tiếp tục'); });
    dialog.querySelector('#pauseCheckpoint').addEventListener('click', () => openSaves('load'));
    dialog.querySelector('#pauseSave').addEventListener('click', () => openSaves('save'));
  }
  function toggleSound() {
    const on = !$('#soundButton').classList.contains('is-on');
    document.querySelectorAll('.sound-toggle').forEach(button => {
      button.classList.toggle('is-on', on);
      button.setAttribute('aria-label', on ? 'Tắt âm thanh' : 'Bật âm thanh');
    });
    showToast(on ? 'Âm thanh đã bật' : 'Âm thanh đã tắt');
    if (on) playOpeningPiano();
    else stopOpeningMusic();
    if (!backdrop.classList.contains('is-hidden') && dialog.querySelector('#pauseSound')) openPause();
  }
  function setGameplayHud(visible) {
    const hud = $('#gameHud');
    if (hud) hud.classList.toggle('is-hidden', !visible);
  }
  function returnToTitle() {
    closeDialog();
    letterRun++;
    letterReady = false;
    currentChapter = 'Màn hình bắt đầu';
    $('#gameLoading').classList.add('is-hidden');
    letterScreen.classList.add('is-hidden');
    streetScreen.classList.add('is-hidden');
    setGameplayHud(false);
    if (window.stopStreetScene) window.stopStreetScene();
    resetStoryScenes();
    titleScreen.classList.remove('is-hidden');
    stopOpeningMusic();
    playOpeningPiano();
    updateContinue();
    showToast('Đã trở về màn hình bắt đầu');
  }
  function restartChapter() {
    closeDialog();
    letterRun++;
    letterReady = false;
    currentChapter = 'Ngày 13 tháng 06';
    $('#gameLoading').classList.add('is-hidden');
    titleScreen.classList.add('is-hidden');
    streetScreen.classList.add('is-hidden');
    setGameplayHud(false);
    if (window.stopStreetScene) window.stopStreetScene();
    resetStoryScenes();
    letterScreen.classList.remove('is-hidden');
    startLetterSequence();
    showToast('Đã chơi lại chương');
  }
  const LETTER_DATE = 'Ngày 13 tháng 06';
  const LETTER_LINE = 'Cuộc gọi từ luật sư của ông nội tôi.';
  const letterScreen = $('#letterScreen');
  const streetScreen = $('#streetScreen');
  const letterDate = $('#letterDate');
  const letterLine = $('#letterLine');
  let letterRun = 0;
  let letterReady = false;

  function wait(ms) { return new Promise(resolve => window.setTimeout(resolve, ms)); }

  function startLetterSequence() {
    const run = ++letterRun;
    const dateText = letterDate.querySelector('.letter-text');
    const lineText = letterLine.querySelector('.letter-text');
    dateText.textContent = '';
    lineText.textContent = '';
    letterDate.classList.remove('is-typing');
    letterLine.classList.remove('is-typing');
    letterScreen.classList.remove('is-ready');
    letterReady = false;

    async function typeInto(el, text, speed) {
      el.classList.add('is-typing');
      for (const ch of text) {
        if (run !== letterRun) return false;
        el.querySelector('.letter-text').textContent += ch;
        await wait(speed);
      }
      el.classList.remove('is-typing');
      return run === letterRun;
    }

    (async () => {
      if (!(await typeInto(letterDate, LETTER_DATE, 52))) return;
      await wait(320);
      if (run !== letterRun) return;
      if (!(await typeInto(letterLine, LETTER_LINE, 42))) return;
      if (run !== letterRun) return;
      letterReady = true;
      letterScreen.classList.add('is-ready');
    })();
  }

  function finishLetterTyping() {
    letterRun++;
    letterDate.querySelector('.letter-text').textContent = LETTER_DATE;
    letterLine.querySelector('.letter-text').textContent = LETTER_LINE;
    letterDate.classList.remove('is-typing');
    letterLine.classList.remove('is-typing');
    letterReady = true;
    letterScreen.classList.add('is-ready');
  }

  function openStreetScene() {
    if (letterScreen.classList.contains('is-hidden')) return;
    letterRun++;
    letterScreen.classList.add('is-hidden');
    setGameplayHud(false);
    streetScreen.classList.remove('is-hidden');
    currentChapter = 'Trước cửa nhà';
    if (window.startStreetScene) window.startStreetScene();
    else window.addEventListener('street-scene-ready', () => window.startStreetScene(), {once:true});
  }

  function advanceLetterScreen() {
    if (letterScreen.classList.contains('is-hidden')) return;
    if (!letterReady) { finishLetterTyping(); return; }
    openStreetScene();
  }

  /* ---------- Phone chat + last will ---------- */
  const phoneScreen = $('#phoneScreen');
  const phoneChat = $('#phoneChat');
  const willScreen = $('#willScreen');
  const willScroll = $('#willScroll');
  const willHeirBlock = $('#willHeirBlock');
  const willScrollHint = $('#willScrollHint');
  let phoneTimers = [];
  let phoneRun = 0;
  let phoneReady = false;
  let willContinueReady = false;

  function clearPhoneTimers() {
    phoneTimers.forEach(id => window.clearTimeout(id));
    phoneTimers = [];
  }

  function phoneLawyerRow() {
    return `<div class="chat-row them">
      <span class="chat-avatar" aria-hidden="true">TĐ</span>
      <div class="chat-content">
        <span class="chat-sender">Luật sư</span>
        <div class="chat-bubble">Tôi gửi cho cậu bản di chúc, xem rồi xác nhận nhé.<div class="chat-file"><span class="chat-file-icon" aria-hidden="true">PDF</span><span class="chat-file-info"><b>Ban_di_chuc.pdf</b><small>1 trang · 248 KB</small></span></div></div>
      </div>
    </div>`;
  }

  function phonePlayerRow() {
    const name = getPlayerName();
    const initial = name.trim().charAt(0).toUpperCase() || 'B';
    return `<div class="chat-row me">
      <span class="chat-avatar" aria-hidden="true">${esc(initial)}</span>
      <div class="chat-content">
        <span class="chat-sender">${esc(name)}</span>
        <div class="chat-bubble">Được.</div>
      </div>
    </div>`;
  }

  function phoneTypingRow() {
    return `<div class="chat-row them typing-row">
      <span class="chat-avatar" aria-hidden="true">TĐ</span>
      <div class="chat-content">
        <span class="chat-sender">Luật sư</span>
        <div class="chat-bubble chat-typing"><i></i><i></i><i></i></div>
      </div>
    </div>`;
  }

  function scrollPhoneChat() {
    phoneChat.scrollTop = phoneChat.scrollHeight;
  }

  function startPhoneSequence() {
    const run = ++phoneRun;
    phoneReady = false;
    clearPhoneTimers();
    phoneScreen.classList.remove('is-ready');
    phoneChat.innerHTML = '<div class="chat-day">Hôm nay</div>';

    const later = (fn, ms) => phoneTimers.push(window.setTimeout(() => { if (run === phoneRun) fn(); }, ms));

    later(() => {
      phoneChat.insertAdjacentHTML('beforeend', phoneTypingRow());
      scrollPhoneChat();
    }, 420);

    later(() => {
      phoneChat.querySelector('.typing-row')?.remove();
      phoneChat.insertAdjacentHTML('beforeend', phoneLawyerRow());
      scrollPhoneChat();
    }, 1250);

    later(() => {
      phoneChat.insertAdjacentHTML('beforeend', phoneTypingRow());
      scrollPhoneChat();
    }, 2050);

    later(() => {
      phoneChat.querySelector('.typing-row')?.remove();
      phoneChat.insertAdjacentHTML('beforeend', phonePlayerRow());
      scrollPhoneChat();
    }, 2800);

    later(() => {
      phoneReady = true;
      phoneScreen.classList.add('is-ready');
    }, 3300);
  }

  function finishPhoneSequence() {
    clearPhoneTimers();
    phoneRun++;
    phoneChat.innerHTML = `<div class="chat-day">Hôm nay</div>${phoneLawyerRow()}${phonePlayerRow()}`;
    scrollPhoneChat();
    phoneReady = true;
    phoneScreen.classList.add('is-ready');
  }

  function openPhoneScene() {
    if (streetScreen.classList.contains('is-hidden')) return;
    if (window.stopStreetScene) window.stopStreetScene();
    streetScreen.classList.add('is-hidden');
    phoneScreen.classList.remove('is-hidden');
    setGameplayHud(true);
    currentChapter = 'Tin nhắn của luật sư';
    startPhoneSequence();
  }

  function advancePhoneScene() {
    if (phoneScreen.classList.contains('is-hidden')) return;
    if (!phoneReady) { finishPhoneSequence(); return; }
    openWillScene();
  }

  function updateWillScrollState() {
    if (willScreen.classList.contains('is-hidden')) return;
    const scrollRect = willScroll.getBoundingClientRect();
    const heirRect = willHeirBlock.getBoundingClientRect();
    const signaturesVisible = heirRect.top < scrollRect.bottom - 90;
    willContinueReady = signaturesVisible;
    if (heirRect.top < scrollRect.bottom - 24) willHeirBlock.classList.add('is-signed');

    const button = $('#willScrollButton');
    if (signaturesVisible) {
      if (button.dataset.mode !== 'continue') {
        button.dataset.mode = 'continue';
        button.innerHTML = 'Tiếp tục <span aria-hidden="true">▸</span>';
        button.classList.add('is-continue');
      }
    } else if (button.dataset.mode !== 'scroll') {
      button.dataset.mode = 'scroll';
      button.innerHTML = 'Cuộn xuống phần ký tên <span aria-hidden="true">↓</span>';
      button.classList.remove('is-continue');
    }
    willScrollHint.classList.remove('is-hidden');
  }

  function openWillScene() {
    if (phoneScreen.classList.contains('is-hidden')) return;
    clearPhoneTimers();
    phoneRun++;
    phoneReady = false;
    phoneScreen.classList.add('is-hidden');
    phoneScreen.classList.remove('is-ready');

    const name = getPlayerName();
    $('#willHeirNameInline').textContent = name;
    $('#willHeirName').textContent = name;
    $('#willHeirSign').textContent = name;
    willHeirBlock.classList.remove('is-signed');
    willContinueReady = false;
    const button = $('#willScrollButton');
    button.dataset.mode = 'scroll';
    button.innerHTML = 'Cuộn xuống phần ký tên <span aria-hidden="true">↓</span>';
    button.classList.remove('is-continue');
    willScreen.classList.remove('is-hidden');
    setGameplayHud(true);
    currentChapter = 'Bản di chúc';
    willScroll.scrollTop = 0;
    willScrollHint.classList.remove('is-hidden');
    window.requestAnimationFrame(updateWillScrollState);
  }

  /* ---------- 3D living-room cutscene + dialogue ---------- */
  const roomScreen = $('#roomScreen');
  const roomDialogue = $('#roomDialogue');
  const cutsceneSkip = $('#cutsceneSkip');
  const skipCount = $('#skipCount');
  const departureScreen = $('#departureScreen');
  const departureText = $('#departureText .departure-text-inner');
  const homeLetterScreen = $('#homeLetterScreen');
  const noteDialogue = $('#noteDialogue');
  const homeRoomScreen = $('#homeRoomScreen');
  const homeRoomImage = $('#homeRoomImage');
  const taxiScreen = $('#taxiScreen');
  const taxiDialogue = $('#taxiDialogue');
  const taxiSpeaker = $('#taxiSpeaker');
  const taxiLine = $('#taxiLine');
  const taxiNext = $('#taxiNext');
  const chaseBriefScreen = $('#chaseBriefScreen');
  const chaseBriefText = $('#chaseBriefText .departure-text-inner');
  const buildEndScreen = $('#buildEndScreen');
  const busScreen = $('#busScreen');
  const busSkip = $('#busSkip');
  const busSkipCount = $('#busSkipCount');
  const chapterTwoScreen = $('#chapterTwoScreen');
  const chapterTwoImage = $('#chapterTwoImage');
  const callScreen = $('#callScreen');
  const callStatus = $('#callStatus');
  const callTimer = $('#callTimer');
  const callDialogue = $('#callDialogue');
  const callNext = $('#callNext');
  const ROOM_IMAGE_PRIMARY = 'assets/room-after-letter.jpg';
  const ROOM_IMAGE_FALLBACK = 'assets/lawyer-cutscene.jpg';
  // Ảnh người dùng gửi cho cảnh sau khi lên xe buýt.
  const CHAPTER_IMAGE_PRIMARY = 'assets/chapter-2-scene.jpg';
  const CHAPTER_IMAGE_FALLBACK = 'assets/chapter-2-call.svg';
  const BUS_SECONDS = 9;
  const CHASE_BRIEF_TEXT = 'Cut tất cả mọi thứ bạn đã làm khắp nhà bạn. Và giờ hãy chạy nhanh trước thời gian đếm ngược kết thúc, kết thúc xe không chở bạn nữa và thua.';
  const TAXI_LINES = [
    {speaker: 'Bạn', line: 'Có kẻ theo dõi tôi.'},
    {speaker: 'Tài xế', line: 'Ngồi vững.'}
  ];
  const NOTE_TEXT = 'Luật sư Trung đã rời đi';
  const CUTSCENE_SECONDS = 7;
  let roomTimers = [];
  let skipInterval = null;
  let roomCutsceneActive = false;
  let roomDialogueReady = false;
  let skipRemaining = CUTSCENE_SECONDS;
  let departureRun = 0;
  let departureReady = false;
  let departureTimers = [];
  let noteTimers = [];
  let noteReady = false;
  let taxiTimers = [];
  let taxiLineIndex = 0;
  let taxiReady = false;
  let briefTimers = [];
  let briefRun = 0;
  let briefReady = false;
  let roomImageRequested = false;
  let busTimers = [];
  let busInterval = null;
  let busSkipRemaining = BUS_SECONDS;
  let chapterTwoTimers = [];
  let chapterTwoReady = false;
  let chapterImageRequested = false;
  let callTimers = [];
  let callInterval = null;
  let callReady = false;
  let callSeconds = 0;

  function clearRoomTimers() {
    if (skipInterval) { window.clearInterval(skipInterval); skipInterval = null; }
    roomTimers.forEach(id => window.clearTimeout(id));
    roomTimers = [];
  }

  function clearDepartureTimers() {
    departureTimers.forEach(id => window.clearTimeout(id));
    departureTimers = [];
  }

  function clearNoteTimers() {
    noteTimers.forEach(id => window.clearTimeout(id));
    noteTimers = [];
  }

  function clearTaxiTimers() {
    taxiTimers.forEach(id => window.clearTimeout(id));
    taxiTimers = [];
  }

  function clearBriefTimers() {
    briefTimers.forEach(id => window.clearTimeout(id));
    briefTimers = [];
  }

  function clearBusTimers() {
    if (busInterval) { window.clearInterval(busInterval); busInterval = null; }
    busTimers.forEach(id => window.clearTimeout(id));
    busTimers = [];
  }

  function clearChapterTimers() {
    chapterTwoTimers.forEach(id => window.clearTimeout(id));
    chapterTwoTimers = [];
  }

  function clearCallTimers() {
    if (callInterval) { window.clearInterval(callInterval); callInterval = null; }
    callTimers.forEach(id => window.clearTimeout(id));
    callTimers = [];
  }

  function prepareRoomImage() {
    if (roomImageRequested) return;
    roomImageRequested = true;
    const probe = new Image();
    probe.onload = () => { homeRoomImage.src = ROOM_IMAGE_PRIMARY; homeRoomImage.dataset.source = 'room'; };
    probe.onerror = () => { homeRoomImage.src = ROOM_IMAGE_FALLBACK; homeRoomImage.dataset.source = 'fallback'; };
    probe.src = ROOM_IMAGE_PRIMARY;
  }

  function openRoomCutscene() {
    if (willScreen.classList.contains('is-hidden')) return;
    willContinueReady = false;
    willScreen.classList.add('is-hidden');
    clearRoomTimers();
    roomScreen.classList.remove('is-hidden', 'is-dialogue');
    roomScreen.classList.add('is-cutscene');
    roomDialogue.classList.remove('is-visible');
    setGameplayHud(false);
    currentChapter = 'Phòng khách – Luật sư Trung';

    if (window.startRoomScene) window.startRoomScene();

    roomCutsceneActive = true;
    roomDialogueReady = false;
    skipRemaining = CUTSCENE_SECONDS;
    skipCount.textContent = String(skipRemaining);
    cutsceneSkip.classList.remove('is-hidden');

    skipInterval = window.setInterval(() => {
      skipRemaining -= 1;
      if (skipRemaining <= 0) {
        skipRemaining = 0;
        skipCount.textContent = '0';
        finishRoomCutscene();
        return;
      }
      skipCount.textContent = String(skipRemaining);
    }, 1000);
  }

  function finishRoomCutscene() {
    if (!roomCutsceneActive) return;
    roomCutsceneActive = false;
    clearRoomTimers();
    cutsceneSkip.classList.add('is-hidden');
    roomScreen.classList.remove('is-cutscene');
    roomScreen.classList.add('is-dialogue');
    if (window.setRoomDialogueMode) window.setRoomDialogueMode(true);
    roomDialogue.classList.add('is-visible');
    setGameplayHud(true);
    currentChapter = 'Phòng khách – Luật sư Trung';
    roomDialogueReady = false;
    roomTimers.push(window.setTimeout(() => { roomDialogueReady = true; }, 420));
  }

  function openDepartureScreen() {
    if (!roomScreen.classList.contains('is-dialogue')) return;
    roomDialogueReady = false;
    roomScreen.classList.add('is-hidden');
    roomScreen.classList.remove('is-dialogue', 'is-cutscene');
    roomDialogue.classList.remove('is-visible');
    if (window.stopRoomScene) window.stopRoomScene();
    setGameplayHud(false);
    currentChapter = NOTE_TEXT;
    departureScreen.classList.remove('is-hidden');
    startDepartureSequence();
  }

  function startDepartureSequence() {
    const run = ++departureRun;
    clearDepartureTimers();
    departureReady = false;
    departureScreen.classList.remove('is-ready');
    departureText.textContent = '';
    let index = 0;
    const tick = () => {
      if (run !== departureRun) return;
      index += 1;
      departureText.textContent = NOTE_TEXT.slice(0, index);
      if (index < NOTE_TEXT.length) {
        departureTimers.push(window.setTimeout(tick, 75));
      } else {
        departureReady = true;
        departureScreen.classList.add('is-ready');
      }
    };
    departureTimers.push(window.setTimeout(tick, 260));
  }

  function finishDepartureTyping() {
    departureRun++;
    clearDepartureTimers();
    departureText.textContent = NOTE_TEXT;
    departureReady = true;
    departureScreen.classList.add('is-ready');
  }

  function advanceDepartureScreen() {
    if (departureScreen.classList.contains('is-hidden')) return;
    if (!departureReady) { finishDepartureTyping(); return; }
    openHomeLetterScene();
  }

  function openHomeLetterScene() {
    departureRun++;
    clearDepartureTimers();
    departureReady = false;
    departureScreen.classList.add('is-hidden');
    departureScreen.classList.remove('is-ready');
    homeLetterScreen.classList.remove('is-hidden');
    setGameplayHud(true);
    currentChapter = 'Lá thư của ông';
    $('#noteSpeaker').textContent = getPlayerName();
    noteDialogue.classList.remove('is-visible');
    clearNoteTimers();
    noteReady = false;
    prepareRoomImage();
    noteTimers.push(window.setTimeout(() => noteDialogue.classList.add('is-visible'), 650));
    noteTimers.push(window.setTimeout(() => { noteReady = true; }, 1200));
  }

  /* ---------- Room after the letter → taxi dialogue → chase briefing ---------- */
  function openHomeRoomScene() {
    if (homeLetterScreen.classList.contains('is-hidden')) return;
    clearNoteTimers();
    noteReady = false;
    noteDialogue.classList.remove('is-visible');
    homeLetterScreen.classList.add('is-hidden');
    clearTaxiTimers();
    taxiReady = false;
    homeRoomScreen.classList.remove('is-hidden');
    setGameplayHud(true);
    currentChapter = 'Căn phòng của ông';
  }

  function advanceHomeLetter() {
    if (homeLetterScreen.classList.contains('is-hidden')) return;
    if (!noteReady) { noteReady = true; noteDialogue.classList.add('is-visible'); return; }
    openHomeRoomScene();
  }

  function showTaxiLine(index) {
    const entry = TAXI_LINES[index];
    if (!entry) return;
    taxiSpeaker.textContent = entry.speaker;
    taxiLine.textContent = entry.line;
    taxiNext.textContent = 'Nhấp để tiếp tục ▸';
    taxiDialogue.classList.remove('is-visible');
    taxiReady = false;
    taxiTimers.push(window.setTimeout(() => {
      taxiDialogue.classList.add('is-visible');
      taxiReady = true;
    }, 380));
  }

  function openTaxiScene() {
    if (homeRoomScreen.classList.contains('is-hidden')) return;
    homeRoomScreen.classList.add('is-hidden');
    clearTaxiTimers();
    taxiLineIndex = 0;
    taxiReady = false;
    taxiDialogue.classList.remove('is-visible');
    taxiScreen.classList.remove('is-hidden');
    setGameplayHud(true);
    currentChapter = 'Taxi · Ngồi vững';
    showTaxiLine(taxiLineIndex);
  }

  function advanceTaxiScene() {
    if (taxiScreen.classList.contains('is-hidden')) return;
    if (!taxiReady) { taxiDialogue.classList.add('is-visible'); taxiReady = true; return; }
    if (taxiLineIndex < TAXI_LINES.length - 1) {
      taxiLineIndex += 1;
      showTaxiLine(taxiLineIndex);
      return;
    }
    openBusCutscene();
  }

  /* ---------- Chapter 2 · the hooded passenger boards the last bus ---------- */
  function prepareChapterImage() {
    if (chapterImageRequested) return;
    chapterImageRequested = true;
    const probe = new Image();
    probe.onload = () => {
      chapterTwoImage.src = CHAPTER_IMAGE_PRIMARY;
      chapterTwoScreen.style.setProperty('--chapter-bg', `url('${CHAPTER_IMAGE_PRIMARY}')`);
    };
    probe.onerror = () => { chapterTwoImage.src = CHAPTER_IMAGE_FALLBACK; };
    probe.src = CHAPTER_IMAGE_PRIMARY;
  }

  function openBusCutscene() {
    clearTaxiTimers();
    taxiReady = false;
    taxiDialogue.classList.remove('is-visible');
    taxiScreen.classList.add('is-hidden');
    setGameplayHud(false);
    currentChapter = 'Chương 2 · Chuyến buýt cuối';

    clearBusTimers();
    busScreen.classList.add('is-hidden');
    busScreen.classList.remove('is-playing');
    void busScreen.offsetWidth;
    busScreen.classList.remove('is-hidden');
    busScreen.classList.add('is-playing');

    busSkipRemaining = BUS_SECONDS;
    busSkipCount.textContent = String(busSkipRemaining);
    busInterval = window.setInterval(() => {
      busSkipRemaining = Math.max(0, busSkipRemaining - 1);
      busSkipCount.textContent = String(busSkipRemaining);
    }, 1000);
    busTimers.push(window.setTimeout(openChapterTwoScene, 9500));
  }

  function finishBusCutscene() {
    if (busScreen.classList.contains('is-hidden')) return;
    openChapterTwoScene();
  }

  function openChapterTwoScene() {
    clearBusTimers();
    busScreen.classList.add('is-hidden');
    busScreen.classList.remove('is-playing');
    prepareChapterImage();

    clearChapterTimers();
    chapterTwoReady = false;
    chapterTwoScreen.classList.remove('is-ready', 'is-hidden');
    setGameplayHud(false);
    currentChapter = 'Chương 2: Tiệm cà phê của ông: Về trễ.';
    chapterTwoTimers.push(window.setTimeout(() => {
      chapterTwoReady = true;
      chapterTwoScreen.classList.add('is-ready');
    }, 1400));
  }

  function advanceChapterTwo() {
    if (chapterTwoScreen.classList.contains('is-hidden')) return;
    if (!chapterTwoReady) {
      chapterTwoReady = true;
      chapterTwoScreen.classList.add('is-ready');
      return;
    }
    clearChapterTimers();
    chapterTwoScreen.classList.add('is-hidden');
    chapterTwoScreen.classList.remove('is-ready');
    openCallScene();
  }

  function formatCallTime(total) {
    const minutes = String(Math.floor(total / 60)).padStart(2, '0');
    const seconds = String(total % 60).padStart(2, '0');
    return `${minutes}:${seconds}`;
  }

  function openCallScene() {
    clearCallTimers();
    callReady = false;
    callSeconds = 0;
    callStatus.textContent = 'Cuộc gọi đến';
    callTimer.textContent = '00:00';
    callNext.textContent = 'Nhấp để kết thúc cuộc gọi ▸';
    callDialogue.classList.remove('is-visible');
    callScreen.classList.remove('is-ended', 'is-hidden');
    setGameplayHud(false);
    currentChapter = 'Chương 2 · Cuộc gọi';

    callTimers.push(window.setTimeout(() => { callStatus.textContent = 'Đang kết nối…'; }, 900));
    callTimers.push(window.setTimeout(() => {
      callStatus.textContent = 'Đang gọi';
      callInterval = window.setInterval(() => {
        callSeconds += 1;
        callTimer.textContent = formatCallTime(callSeconds);
      }, 1000);
    }, 1900));
    callTimers.push(window.setTimeout(() => {
      callDialogue.classList.add('is-visible');
      callReady = true;
    }, 2600));
  }

  function advanceCallScene() {
    if (callScreen.classList.contains('is-hidden')) return;
    if (!callReady) {
      callReady = true;
      callStatus.textContent = 'Đang gọi';
      callDialogue.classList.add('is-visible');
      return;
    }
    endCall();
  }

  function endCall() {
    if (callScreen.classList.contains('is-hidden')) return;
    clearCallTimers();
    callReady = false;
    callScreen.classList.add('is-ended');
    callStatus.textContent = 'Cuộc gọi đã kết thúc';
    callDialogue.classList.remove('is-visible');
    callTimers.push(window.setTimeout(openAfterCallCrossroads, 1200));
  }

  function openAfterCallCrossroads() {
    clearCallTimers();
    callReady = false;
    callDialogue.classList.remove('is-visible');
    callScreen.classList.add('is-hidden');
    callScreen.classList.remove('is-ended');
    buildEndScreen.classList.add('is-hidden');
    setGameplayHud(true);
    currentChapter = 'Sau cuộc gọi · Trễ thiệt, má ơi';
    if (window.startForkScenes) window.startForkScenes();
    else {
      setGameplayHud(false);
      openBuildEnd();
    }
  }

  function openBuildEnd() {
    clearCallTimers();
    callDialogue.classList.remove('is-visible');
    callScreen.classList.add('is-hidden');
    callScreen.classList.remove('is-ended');
    setGameplayHud(false);
    buildEndScreen.classList.remove('is-hidden');
    currentChapter = 'Hết bản dựng hiện tại';
  }

  function openChaseBrief() {
    clearTaxiTimers();
    taxiReady = false;
    taxiDialogue.classList.remove('is-visible');
    taxiScreen.classList.add('is-hidden');
    setGameplayHud(false);
    currentChapter = 'Hướng dẫn';
    chaseBriefScreen.classList.remove('is-hidden');
    startChaseBrief();
  }

  function startChaseBrief() {
    const run = ++briefRun;
    clearBriefTimers();
    briefReady = false;
    chaseBriefScreen.classList.remove('is-ready');
    chaseBriefText.textContent = '';
    let index = 0;
    const tick = () => {
      if (run !== briefRun) return;
      index += 1;
      chaseBriefText.textContent = CHASE_BRIEF_TEXT.slice(0, index);
      if (index < CHASE_BRIEF_TEXT.length) {
        briefTimers.push(window.setTimeout(tick, 34));
      } else {
        briefReady = true;
        chaseBriefScreen.classList.add('is-ready');
      }
    };
    briefTimers.push(window.setTimeout(tick, 320));
  }

  function finishChaseBriefTyping() {
    briefRun++;
    clearBriefTimers();
    chaseBriefText.textContent = CHASE_BRIEF_TEXT;
    briefReady = true;
    chaseBriefScreen.classList.add('is-ready');
  }

  function advanceChaseBrief() {
    if (chaseBriefScreen.classList.contains('is-hidden')) return;
    if (!briefReady) { finishChaseBriefTyping(); return; }
    briefRun++;
    clearBriefTimers();
    chaseBriefScreen.classList.add('is-hidden');
    chaseBriefScreen.classList.remove('is-ready');
    openBuildEnd();
  }

  function resetStoryScenes() {
    clearPhoneTimers();
    phoneRun++;
    phoneReady = false;
    willContinueReady = false;
    phoneScreen.classList.add('is-hidden');
    phoneScreen.classList.remove('is-ready');
    willScreen.classList.add('is-hidden');
    willHeirBlock.classList.remove('is-signed');
    streetScreen.classList.remove('is-ready');

    clearRoomTimers();
    roomCutsceneActive = false;
    roomDialogueReady = false;
    cutsceneSkip.classList.add('is-hidden');
    roomDialogue.classList.remove('is-visible');
    roomScreen.classList.add('is-hidden');
    roomScreen.classList.remove('is-cutscene', 'is-dialogue');
    if (window.stopRoomScene) window.stopRoomScene();

    departureRun++;
    clearDepartureTimers();
    departureReady = false;
    departureScreen.classList.add('is-hidden');
    departureScreen.classList.remove('is-ready');

    clearNoteTimers();
    noteReady = false;
    noteDialogue.classList.remove('is-visible');
    homeLetterScreen.classList.add('is-hidden');

    clearTaxiTimers();
    taxiLineIndex = 0;
    taxiReady = false;
    taxiDialogue.classList.remove('is-visible');
    taxiScreen.classList.add('is-hidden');

    briefRun++;
    clearBriefTimers();
    briefReady = false;
    chaseBriefText.textContent = '';
    chaseBriefScreen.classList.add('is-hidden');
    chaseBriefScreen.classList.remove('is-ready');

    homeRoomScreen.classList.add('is-hidden');
    buildEndScreen.classList.add('is-hidden');

    clearBusTimers();
    busSkipRemaining = BUS_SECONDS;
    busSkipCount.textContent = String(BUS_SECONDS);
    busScreen.classList.add('is-hidden');
    busScreen.classList.remove('is-playing');

    clearChapterTimers();
    chapterTwoReady = false;
    chapterTwoScreen.classList.add('is-hidden');
    chapterTwoScreen.classList.remove('is-ready');

    clearCallTimers();
    callReady = false;
    callSeconds = 0;
    callStatus.textContent = 'Cuộc gọi đến';
    callTimer.textContent = '00:00';
    callDialogue.classList.remove('is-visible');
    callScreen.classList.add('is-hidden');
    callScreen.classList.remove('is-ended');
    if (window.resetForkScenes) window.resetForkScenes();
    if (window.resetChapterThree) window.resetChapterThree();
    if (window.resetChapterLibrary) window.resetChapterLibrary();
  }

  function newGame() {
    openDialog(`${dialogHeader('KHỞI TẠO HÀNH TRÌNH', 'Ai sẽ bước qua cánh cửa?')}<p class="dialog-copy">Đặt tên cho nhân vật của bạn. Tiến trình khởi đầu sẽ được ghi vào ô lưu đầu tiên đang trống.</p><label class="name-label" for="playerName">TÊN NHÂN VẬT</label><input class="name-input" id="playerName" maxlength="24" placeholder="Tên của bạn" value="${esc(localStorage.getItem('soul-player-name') || '')}"><div class="dialog-actions"><button class="dialog-button" data-close>Để sau</button><button class="dialog-button primary" id="beginJourney">Bắt đầu</button></div>`);
    dialog.querySelector('#beginJourney').addEventListener('click', () => {
      const name = dialog.querySelector('#playerName').value.trim() || 'Lữ khách';
      localStorage.setItem('soul-player-name', name);
      const emptySlot = Array.from({length:34}, (_, i) => i + 1).find(slot => !saves[slot]) || 1;
      saves[emptySlot] = {name, chapter:'Màn hình bắt đầu', date:nowString(), updated:Date.now()};
      persistSaves(); closeDialog();
      showToast(`Đã tạo hành trình cho ${name} · Ô lưu ${String(emptySlot).padStart(2, '0')}`);
      playOpeningPiano();
      titleScreen.classList.add('is-hidden');
      stopOpeningMusic();
      setGameplayHud(false);
      resetStoryScenes();
      currentChapter = 'Màn hình bắt đầu';
      $('#gameLoading').classList.remove('is-hidden');

      window.setTimeout(() => {
        $('#gameLoading').classList.add('is-hidden');
        letterScreen.classList.remove('is-hidden');
        currentChapter = 'Ngày 13 tháng 06';
        startLetterSequence();
      }, 3200);
    });
  }
  function continueGame() {
    const latest = Object.values(saves).sort((a,b) => b.updated - a.updated)[0];
    if (!latest) { showToast('Chưa có tiến trình · Hãy bắt đầu hành trình'); return; }
    closeDialog(); showToast(`Tiếp tục: ${latest.chapter} · ${latest.name || 'Lữ khách'}`);
  }
  function replayChapter() {
    const latestEntry = Object.entries(saves).sort((a,b) => b[1].updated - a[1].updated)[0];
    if (!latestEntry) { showToast('Chưa có chương để chơi lại'); return; }
    const [slot, record] = latestEntry;
    openDialog(`${dialogHeader('XÁC NHẬN', 'Chơi lại chương?')}<p class="dialog-copy">Tiến trình gần nhất của <em>${esc(record.name)}</em> sẽ được đưa về đầu chương. Thao tác này cập nhật ô lưu ${String(slot).padStart(2, '0')}.</p><div class="dialog-actions"><button class="dialog-button" data-close>Hủy</button><button class="dialog-button primary" id="confirmReplay">Chơi lại</button></div>`);
    dialog.querySelector('#confirmReplay').addEventListener('click', () => {
      saves[slot] = {...record, chapter:'Màn hình bắt đầu', date:nowString(), updated:Date.now()};
      persistSaves();
      restartChapter();
    });
  }
  $('#enterButton').addEventListener('click', () => {
    splash.classList.add('leaving');
    window.setTimeout(() => { splash.classList.add('is-hidden'); titleScreen.classList.remove('is-hidden'); }, 650);
  });
  letterScreen.addEventListener('click', advanceLetterScreen);
  letterScreen.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      advanceLetterScreen();
    }
  });
  streetScreen.addEventListener('click', () => {
    if (streetScreen.classList.contains('is-hidden') || !streetScreen.classList.contains('is-ready')) return;
    openPhoneScene();
  });
  phoneScreen.addEventListener('click', advancePhoneScene);
  phoneScreen.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      advancePhoneScene();
    }
  });
  willScroll.addEventListener('scroll', updateWillScrollState, {passive: true});
  $('#willScrollButton').addEventListener('click', event => {
    event.stopPropagation();
    if (willContinueReady) {
      openRoomCutscene();
      return;
    }
    const scrollRect = willScroll.getBoundingClientRect();
    const delta = willHeirBlock.getBoundingClientRect().top - scrollRect.top - 90;
    willScroll.scrollTo({top: willScroll.scrollTop + delta, behavior: 'smooth'});
  });
  window.addEventListener('resize', updateWillScrollState);

  cutsceneSkip.addEventListener('click', event => {
    event.stopPropagation();
    if (roomCutsceneActive) finishRoomCutscene();
  });
  roomScreen.addEventListener('click', () => {
    if (!roomScreen.classList.contains('is-dialogue') || !roomDialogueReady) return;
    openDepartureScreen();
  });
  departureScreen.addEventListener('click', advanceDepartureScreen);
  departureScreen.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      advanceDepartureScreen();
    }
  });
  homeLetterScreen.addEventListener('click', advanceHomeLetter);
  homeLetterScreen.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      advanceHomeLetter();
    }
  });
  homeRoomScreen.addEventListener('click', openTaxiScene);
  homeRoomScreen.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openTaxiScene();
    }
  });
  taxiScreen.addEventListener('click', advanceTaxiScene);
  taxiScreen.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      advanceTaxiScene();
    }
  });
  chaseBriefScreen.addEventListener('click', advanceChaseBrief);
  chaseBriefScreen.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      advanceChaseBrief();
    }
  });
  busSkip.addEventListener('click', event => {
    event.stopPropagation();
    finishBusCutscene();
  });
  chapterTwoScreen.addEventListener('click', advanceChapterTwo);
  chapterTwoScreen.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      advanceChapterTwo();
    }
  });
  callScreen.addEventListener('click', advanceCallScene);
  callScreen.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      advanceCallScene();
    }
  });
  buildEndScreen.addEventListener('click', returnToTitle);
  buildEndScreen.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      returnToTitle();
    }
  });

  $('#newGameButton').addEventListener('click', newGame);
  $('#continueButton').addEventListener('click', continueGame);
  $('#loadButton').addEventListener('click', () => openSaves('load'));
  $('#chaptersButton').addEventListener('click', openChapters);
  $('#hamburgerButton').addEventListener('click', openMenu);
  $('#pauseButton').addEventListener('click', openPause);
  $('#soundButton').addEventListener('click', toggleSound);
  $('#hudMenuButton').addEventListener('click', openMenu);
  $('#hudPauseButton').addEventListener('click', openPause);
  $('#hudSoundButton').addEventListener('click', toggleSound);
  if ($('#soundButton').classList.contains('is-on')) $('#hudSoundButton').classList.add('is-on');
  window.setGameplayHud = setGameplayHud;
  window.setStoryChapter = name => { currentChapter = name; };
  window.showGameToast = showToast;
  window.returnToTitleFromLibrary = returnToTitle;
  window.refreshChapterAccess = updateChapterAccess;
  window.addEventListener('gameplay-start', () => setGameplayHud(true));
  window.addEventListener('gameplay-end', () => setGameplayHud(false));
  $('#curtainToggle').addEventListener('click', () => {
    const isOpen = $('#curtainToggle').getAttribute('aria-expanded') === 'true';
    $('#curtainToggle').setAttribute('aria-expanded', String(!isOpen));
    $('#curtainPanel').classList.toggle('open', !isOpen);
    $('#curtainPanel').setAttribute('aria-hidden', String(isOpen));
  });
  $('#closeCurtain').addEventListener('click', () => {
    $('#curtainToggle').setAttribute('aria-expanded', 'false');
    $('#curtainPanel').classList.remove('open');
    $('#curtainPanel').setAttribute('aria-hidden', 'true');
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !backdrop.classList.contains('is-hidden')) closeDialog();
    if (event.key === 'Escape' && $('#curtainToggle').getAttribute('aria-expanded') === 'true') $('#closeCurtain').click();
  });
  if (prefs.brightness !== 100) shell.style.filter = `brightness(${prefs.brightness}%)`;
  updateContinue();
})();
