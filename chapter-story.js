(() => {
  const $ = (selector) => document.querySelector(selector);
  const pad2 = (value) => String(value).padStart(2, '0');
  const UNLOCK_KEY = 'soul-of-karma-chapters-unlocked-v1';
  const CHARACTER_VIEWER_LOCK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';

  function toast(message) {
    if (window.showGameToast) window.showGameToast(message);
  }

  function setStoryChapter(value) {
    if (window.setStoryChapter) window.setStoryChapter(value);
  }

  /* ---------- Unlock state for Chapter - Story ---------- */
  function isChapterStoryUnlocked() {
    try { return localStorage.getItem(UNLOCK_KEY) === '1'; } catch { return false; }
  }

  function setChapterStoryUnlocked(value) {
    try {
      if (value) localStorage.setItem(UNLOCK_KEY, '1');
      else localStorage.removeItem(UNLOCK_KEY);
    } catch { /* storage can be unavailable in private contexts */ }
    if (window.refreshChapterAccess) window.refreshChapterAccess();
  }

  /* ---------- Chapter 3: The strange hotel ---------- */
  const c3Opening = $('#chapter3Opening');
  const c3Boxes = $('#chapter3Boxes');
  const c3Ending = $('#chapter3Ending');
  const c3Dialogue = $('#chapter3Dialogue');
  const c3Video = $('#chapter3Video');
  const c3EndingPrompt = $('#chapter3EndingPrompt');

  let c3Timers = [];
  let c3Stage = '';
  let c3InputReady = false;

  function clearC3Timers() {
    c3Timers.forEach((id) => window.clearTimeout(id));
    c3Timers = [];
  }

  function c3Later(callback, delay) {
    const id = window.setTimeout(callback, delay);
    c3Timers.push(id);
    return id;
  }

  function stopC3Video() {
    if (!c3Video) return;
    try { c3Video.pause(); } catch { /* ignore */ }
  }

  function resetChapterThree() {
    clearC3Timers();
    stopC3Video();
    c3Stage = '';
    c3InputReady = false;
    [c3Opening, c3Boxes, c3Ending].forEach((screen) => {
      if (screen) screen.classList.add('is-hidden');
    });
    if (c3Boxes) c3Boxes.classList.remove('is-glitching');
    if (c3Ending) c3Ending.classList.remove('is-ready');
    if (c3Dialogue) c3Dialogue.classList.remove('is-visible');
  }

  function openChapterThree() {
    if (c3Stage || !c3Opening) return;
    if (window.resetForkScenes) window.resetForkScenes();
    resetChapterThree();
    resetChapterLibrary();
    if (window.setGameplayHud) window.setGameplayHud(false);

    c3Stage = 'opening';
    c3InputReady = false;
    c3Opening.classList.remove('is-hidden');
    c3Later(() => { if (c3Stage === 'opening') c3InputReady = true; }, 320);
    setStoryChapter('Chương 3: Màu đỏ: Khách sạn kỳ lạ.');
  }

  function advanceC3Opening() {
    if (c3Stage !== 'opening' || !c3InputReady) return;
    clearC3Timers();
    c3InputReady = false;
    c3Opening.classList.add('is-hidden');
    c3Stage = 'boxes';
    c3Dialogue.classList.remove('is-visible');
    c3Boxes.classList.remove('is-hidden');
    c3Later(() => {
      if (c3Stage !== 'boxes') return;
      c3Dialogue.classList.add('is-visible');
      c3InputReady = true;
    }, 260);
  }

  function startC3GlitchCut() {
    if (c3Stage !== 'boxes' || !c3InputReady) return;
    clearC3Timers();
    c3InputReady = false;
    c3Dialogue.classList.remove('is-visible');
    c3Boxes.classList.add('is-glitching');
    c3Stage = 'glitch';
    setStoryChapter('Chương 3: Màu đỏ: Khách sạn kỳ lạ. Kết thúc.');
    c3Later(openC3Ending, 760);
  }

  function openC3Ending() {
    clearC3Timers();
    c3Stage = 'ending';
    c3InputReady = false;
    c3Boxes.classList.add('is-hidden');
    c3Boxes.classList.remove('is-glitching');
    c3Ending.classList.remove('is-hidden', 'is-ready');

    if (c3Video) {
      try {
        c3Video.muted = true;
        c3Video.defaultMuted = true;
        c3Video.currentTime = 0;
        const attempt = c3Video.play();
        if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
      } catch { /* poster remains visible if autoplay is blocked */ }
    }

    setStoryChapter('Chương 3: Màu đỏ: Khách sạn kỳ lạ. Kết thúc.');
    c3Later(() => {
      if (c3Stage !== 'ending') return;
      c3InputReady = true;
      c3Ending.classList.add('is-ready');
      if (c3EndingPrompt) c3EndingPrompt.textContent = 'Nhấp bất kỳ để mở khóa Chương - Story';
    }, 1500);
  }

  function advanceC3Ending() {
    if (c3Stage !== 'ending' || !c3InputReady) return;
    resetChapterThree();
    setChapterStoryUnlocked(true);
    toast('Đã mở khóa chức năng Chương - Story');
    openChapterStoryHub();
  }

  if (c3Opening) {
    c3Opening.addEventListener('click', advanceC3Opening);
    c3Opening.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        advanceC3Opening();
      }
    });
  }
  if (c3Boxes) {
    c3Boxes.addEventListener('click', startC3GlitchCut);
    c3Boxes.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        startC3GlitchCut();
      }
    });
  }
  if (c3Ending) {
    c3Ending.addEventListener('click', advanceC3Ending);
    c3Ending.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        advanceC3Ending();
      }
    });
  }

  /* ---------- Chapter - Story library ---------- */
  const screens = {
    hub: $('#libraryHub'),
    main: $('#libraryMainStory'),
    seven: $('#librarySevenStory'),
    food: $('#libraryFood'),
    gallery: $('#libraryGallery')
  };
  const titleScreen = $('#titleScreen');
  const hubStrip = $('#hubStrip');
  const hubStripWrap = hubStrip ? hubStrip.parentElement : null;
  const sevenGrid = $('#sevenGrid');
  const galleryGrid = $('#galleryGrid');

  const characterViewer = $('#characterViewer');
  const characterViewerImage = $('#characterViewerImage');
  const characterViewerName = $('#characterViewerName');
  const characterViewerNo = $('#characterViewerNo');
  const galleryViewer = $('#galleryViewer');
  const galleryViewerImage = $('#galleryViewerImage');
  const galleryViewerTitle = $('#galleryViewerTitle');
  const galleryViewerNo = $('#galleryViewerNo');

  let libraryOpen = false;
  let libraryView = '';
  let characterIndex = 0;
  let galleryIndex = 0;

  const CHARACTERS = [
    { name: 'Mr. Haller', img: 'assets/character-mr-haller.jpg' },
    { name: 'Tiến Bình', img: 'assets/character-tien-binh.jpg' },
    { name: 'Lục Linh', img: 'assets/character-luc-linh.jpg' },
    { name: 'Hoài Ân', img: 'assets/character-hoai-an.jpg' },
    { name: 'Hòa', img: 'assets/character-hoa.jpg' },
    { name: 'Viên', img: 'assets/character-vien.jpg' },
    { name: 'Mạnh Liên', img: 'assets/character-manh-lien.jpg' }
  ];

  const GALLERY_ITEMS = [
    { src: 'assets/chapter-3-hallway.jpg', title: 'Hành lang', alt: 'Hành lang với những chiếc thùng đồ' },
    { src: 'assets/chapter-3-boxes.jpg', title: 'Còn phải dọn nhà', alt: 'Chồng thùng đồ cũ trong phòng' },
    { src: 'assets/chapter-3-house-poster.jpg', title: 'House', alt: 'Màn hình TV phát sóng với chữ House đỏ' },
    { src: 'assets/chapter-2-scene.jpg', title: 'Chuyến buýt cuối', alt: 'Người trùm kín mặt trên chuyến buýt cuối' },
    { src: 'assets/chapter-2-call.jpg', title: 'Cuộc gọi lúc nửa đêm', alt: 'Màn hình cuộc gọi đến' },
    { src: 'assets/after-call-alley.jpg', title: 'Hẻm sau cuộc gọi', alt: 'Đầu hẻm về đêm sau cuộc gọi' },
    { src: 'assets/red-mist-fork-1.jpg', title: 'Ngã ba sương đỏ', alt: 'Ngã ba đầu tiên trong màn sương đỏ' },
    { src: 'assets/red-mist-fork-2-box.jpg', title: 'Chiếc hộp', alt: 'Ngã ba thứ hai với chiếc hộp trên bàn' },
    { src: 'assets/red-mist-rings.jpg', title: 'Ba vòng tròn', alt: 'Mặt hộp giải mã với ba vòng tròn đồng tâm' },
    { src: 'assets/old-woman-fork.jpg', title: 'Bà lão', alt: 'Bà lão đứng bên ngã ba trong sương đỏ' },
    { src: 'assets/rice-field-cao-ba-quat.jpg', title: 'Ruộng lúa', alt: 'Ruộng lúa quê trên đường Cao Bá Quát' },
    { src: 'assets/red-mist-trap.jpg', title: 'Không lối thoát', alt: 'Màn sương đỏ bao vây con đường chết' },
    { src: 'assets/chase-fork.jpg', title: 'Bị truy đuổi', alt: 'Ngã ba sương đỏ trong cơn truy đuổi' },
    { src: 'assets/carriage-choice.jpg', title: 'Hai cỗ xe ngựa', alt: 'Xe ngựa đỏ và xe ngựa trắng trước ngã ba' },
    { src: 'assets/single-road.jpg', title: 'Con đường duy nhất', alt: 'Con đường duy nhất xuyên qua sương đỏ' },
    { src: 'assets/manamisuzu-cafe.jpg', title: 'Tiệm cà phê của ông', alt: 'Mặt tiền tiệm cà phê lúc hoàng hôn' },
    { src: 'assets/lawyer-cutscene.jpg', title: 'Luật sư Trung', alt: 'Luật sư Trung trong phòng khách' },
    { src: 'assets/character-mr-haller.jpg', title: 'Mr. Haller', alt: 'Chân dung Mr. Haller' },
    { src: 'assets/character-luc-linh.jpg', title: 'Lục Linh', alt: 'Chân dung Lục Linh' },
    { src: 'assets/character-manh-lien.jpg', title: 'Mạnh Liên', alt: 'Chân dung Mạnh Liên' }
  ];

  function buildSevenGrid() {
    if (!sevenGrid) return;
    sevenGrid.innerHTML = CHARACTERS.map((character, index) => `
      <button class="seven-card" type="button" data-character-index="${index}" aria-label="${character.name} · Story đã khóa">
        <span class="seven-card-name">${character.name}</span>
        <span class="seven-card-art">
          <img src="${character.img}" alt="Chân dung ${character.name}" draggable="false" loading="eager">
        </span>
        <span class="seven-card-story">Story</span>
        <span class="seven-card-lock">${CHARACTER_VIEWER_LOCK_ICON} Lock</span>
      </button>`).join('');
  }

  function buildGallery() {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = GALLERY_ITEMS.map((item, index) => `
      <button class="gallery-tile" type="button" data-gallery-index="${index}" aria-label="Ảnh ${pad2(index + 1)}: ${item.title}">
        <img src="${item.src}" alt="${item.alt}" draggable="false" loading="lazy">
        <span class="gallery-tile-shade" aria-hidden="true"></span>
        <span class="gallery-tile-no">${pad2(index + 1)}</span>
        <span class="gallery-tile-name">${item.title}</span>
      </button>`).join('');
  }

  function syncLibraryHud() {
    if (!window.setGameplayHud) return;
    const viewerOpen = (characterViewer && !characterViewer.classList.contains('is-hidden'))
      || (galleryViewer && !galleryViewer.classList.contains('is-hidden'));
    window.setGameplayHud(libraryOpen && !viewerOpen);
  }

  function hideLibraryViewers() {
    if (characterViewer) characterViewer.classList.add('is-hidden');
    if (galleryViewer) galleryViewer.classList.add('is-hidden');
    syncLibraryHud();
  }

  function showLibraryView(view) {
    libraryOpen = true;
    libraryView = view;
    Object.entries(screens).forEach(([key, screen]) => {
      if (screen) screen.classList.toggle('is-hidden', key !== view);
    });
    hideLibraryViewers();
  }

  function openChapterStoryHub() {
    resetChapterThree();
    resetChapterLibrary();
    if (window.resetForkScenes) window.resetForkScenes();
    if (titleScreen) titleScreen.classList.add('is-hidden');
    if (window.setGameplayHud) window.setGameplayHud(true);
    showLibraryView('hub');
    if (hubStripWrap) hubStripWrap.scrollLeft = 0;
    setStoryChapter('Chương - Story');
  }

  function openLibraryPage(view) {
    showLibraryView(view);
    if (view === 'main') setStoryChapter('Main Story');
    else if (view === 'seven') setStoryChapter("7's Main Story");
    else if (view === 'food') setStoryChapter('Food Served Story · Main Mission');
    else if (view === 'gallery') setStoryChapter('Gallery Story');
  }

  function backToLibraryHub() {
    hideLibraryViewers();
    showLibraryView('hub');
    setStoryChapter('Chương - Story');
  }

  function resetChapterLibrary() {
    hideLibraryViewers();
    Object.values(screens).forEach((screen) => {
      if (screen) screen.classList.add('is-hidden');
    });
    libraryOpen = false;
    libraryView = '';
  }

  function closeLibraryToTitle() {
    resetChapterLibrary();
    if (window.returnToTitleFromLibrary) window.returnToTitleFromLibrary();
    else {
      if (titleScreen) titleScreen.classList.remove('is-hidden');
      if (window.setGameplayHud) window.setGameplayHud(false);
    }
  }

  /* Character lightbox */
  function updateCharacterViewer() {
    const character = CHARACTERS[characterIndex];
    if (!character) return;
    characterViewerImage.src = character.img;
    characterViewerImage.alt = `Chân dung ${character.name}`;
    characterViewerName.textContent = character.name;
    characterViewerNo.textContent = `${pad2(characterIndex + 1)} / ${pad2(CHARACTERS.length)} · 7's Main Story`;
  }

  function openCharacterViewer(index) {
    characterIndex = (index + CHARACTERS.length) % CHARACTERS.length;
    updateCharacterViewer();
    characterViewer.classList.remove('is-hidden');
    syncLibraryHud();
  }

  function closeCharacterViewer() {
    characterViewer.classList.add('is-hidden');
    syncLibraryHud();
  }

  function stepCharacterViewer(direction) {
    if (characterViewer.classList.contains('is-hidden')) return;
    characterIndex = (characterIndex + direction + CHARACTERS.length) % CHARACTERS.length;
    updateCharacterViewer();
  }

  /* Gallery lightbox */
  function updateGalleryViewer() {
    const item = GALLERY_ITEMS[galleryIndex];
    if (!item) return;
    galleryViewerImage.src = item.src;
    galleryViewerImage.alt = item.alt;
    galleryViewerTitle.textContent = item.title;
    galleryViewerNo.textContent = `${pad2(galleryIndex + 1)} / ${pad2(GALLERY_ITEMS.length)} · Gallery Story`;
  }

  function openGalleryViewer(index) {
    galleryIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    updateGalleryViewer();
    galleryViewer.classList.remove('is-hidden');
    syncLibraryHud();
  }

  function closeGalleryViewer() {
    galleryViewer.classList.add('is-hidden');
    syncLibraryHud();
  }

  function stepGalleryViewer(direction) {
    if (galleryViewer.classList.contains('is-hidden')) return;
    galleryIndex = (galleryIndex + direction + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    updateGalleryViewer();
  }

  buildSevenGrid();
  buildGallery();

  if (hubStrip) {
    hubStrip.addEventListener('click', (event) => {
      const card = event.target.closest('[data-hub]');
      if (!card) return;
      if (card.classList.contains('is-locked')) {
        toast(card.dataset.locked || 'Nội dung này sẽ được mở ở phần tiếp theo.');
        return;
      }
      const target = card.dataset.hub;
      if (target === 'main' || target === 'seven' || target === 'food' || target === 'gallery') openLibraryPage(target);
    });
  }

  if (sevenGrid) {
    sevenGrid.addEventListener('click', (event) => {
      const card = event.target.closest('[data-character-index]');
      if (!card) return;
      openCharacterViewer(Number(card.dataset.characterIndex));
    });
  }
  if (galleryGrid) {
    galleryGrid.addEventListener('click', (event) => {
      const tile = event.target.closest('[data-gallery-index]');
      if (!tile) return;
      openGalleryViewer(Number(tile.dataset.galleryIndex));
    });
  }

  document.querySelectorAll('.main-chapter-row').forEach((row) => {
    row.addEventListener('click', () => {
      const chapter = Number(row.dataset.mainChapter);
      if (row.classList.contains('is-locked')) {
        toast('Chương 4 đang khóa · Wait');
        return;
      }
      const names = {
        1: 'Chương 1: Di chúc',
        2: 'Chương 2: Tiệm cà phê của ông: Về trễ',
        3: 'Chương 3: Màu đỏ: Khách sạn kỳ lạ'
      };
      toast(`${names[chapter] || `Chương ${chapter}`} · End`);
    });
  });

  $('#libraryHubBack')?.addEventListener('click', closeLibraryToTitle);
  $('#libraryMainBack')?.addEventListener('click', backToLibraryHub);
  $('#librarySevenBack')?.addEventListener('click', backToLibraryHub);
  $('#libraryFoodBack')?.addEventListener('click', backToLibraryHub);
  $('#libraryGalleryBack')?.addEventListener('click', backToLibraryHub);

  $('#foodCardOne')?.addEventListener('click', () => toast('Food 1 · Hiếu Thuận — Nhiệm vụ đã sẵn sàng'));
  $('#foodCardNew')?.addEventListener('click', () => toast('New Food · Chưa có — Sắp ra mắt'));

  if (characterViewer) {
    $('#characterViewerClose')?.addEventListener('click', closeCharacterViewer);
    $('#characterViewerPrev')?.addEventListener('click', () => stepCharacterViewer(-1));
    $('#characterViewerNext')?.addEventListener('click', () => stepCharacterViewer(1));
    characterViewer.addEventListener('click', (event) => {
      if (event.target === characterViewer) closeCharacterViewer();
    });
  }
  if (galleryViewer) {
    $('#galleryViewerClose')?.addEventListener('click', closeGalleryViewer);
    $('#galleryViewerPrev')?.addEventListener('click', () => stepGalleryViewer(-1));
    $('#galleryViewerNext')?.addEventListener('click', () => stepGalleryViewer(1));
    galleryViewer.addEventListener('click', (event) => {
      if (event.target === galleryViewer) closeGalleryViewer();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (!libraryOpen) return;
    const modalOpen = Boolean($('#modalBackdrop') && !$('#modalBackdrop').classList.contains('is-hidden'));
    if (modalOpen) return;

    const galleryViewerOpen = galleryViewer && !galleryViewer.classList.contains('is-hidden');
    const characterViewerOpen = characterViewer && !characterViewer.classList.contains('is-hidden');

    if (event.key === 'Escape') {
      if (galleryViewerOpen) { closeGalleryViewer(); return; }
      if (characterViewerOpen) { closeCharacterViewer(); return; }
      if (libraryView !== 'hub') { backToLibraryHub(); return; }
      closeLibraryToTitle();
      return;
    }
    if (galleryViewerOpen && event.key === 'ArrowLeft') { event.preventDefault(); stepGalleryViewer(-1); return; }
    if (galleryViewerOpen && event.key === 'ArrowRight') { event.preventDefault(); stepGalleryViewer(1); return; }
    if (characterViewerOpen && event.key === 'ArrowLeft') { event.preventDefault(); stepCharacterViewer(-1); return; }
    if (characterViewerOpen && event.key === 'ArrowRight') { event.preventDefault(); stepCharacterViewer(1); }
  });

  window.isChapterStoryUnlocked = isChapterStoryUnlocked;
  window.openChapterThree = openChapterThree;
  window.resetChapterThree = resetChapterThree;
  window.openChapterStoryHub = openChapterStoryHub;
  window.resetChapterLibrary = resetChapterLibrary;
  if (window.refreshChapterAccess) window.refreshChapterAccess();
})();
