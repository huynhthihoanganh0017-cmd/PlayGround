(() => {
  const screenEl = document.querySelector('#forkScreen');
  if (!screenEl) return;

  const world = document.querySelector('#forkWorld');
  const backdrop = document.querySelector('#forkBackdrop');
  const canvas = document.querySelector('#forkCanvas');
  const photo = document.querySelector('#forkPhoto');
  const hotspots = document.querySelector('#forkHotspots');
  const dialogue = document.querySelector('#forkDialogue');
  const speaker = document.querySelector('#forkSpeaker');
  const line = document.querySelector('#forkLine');
  const nextLabel = document.querySelector('#forkNext');
  const prompt = document.querySelector('#forkPrompt');
  const endCard = document.querySelector('#forkEndCard');
  const callChip = document.querySelector('#forkCallChip');
  const callStatus = document.querySelector('#forkCallStatus');
  const mist = document.querySelector('#forkMist');
  const death = document.querySelector('#forkDeath');
  const final = document.querySelector('#forkFinal');

  const SCENES = {
    alley: {
      src: 'assets/after-call-alley.jpg', w: 683, h: 1024,
      alt: 'Đầu hẻm về đêm, nhân vật chính la ó vì về trễ',
      chapter: 'Sau cuộc gọi · Trễ thiệt, má ơi'
    },
    fork1: {
      src: 'assets/red-mist-fork-1.jpg', w: 683, h: 1024,
      alt: 'Ngã ba đầu tiên trong màn sương đỏ với ba lối rẽ',
      chapter: 'Ngã ba sương đỏ · Ngã ba thứ nhất'
    },
    fork2: {
      src: 'assets/red-mist-fork-2-box.jpg', w: 683, h: 1024,
      alt: 'Ngã ba thứ hai trong sương đỏ, có chiếc hộp đặt trên bàn',
      chapter: 'Ngã ba sương đỏ · Chiếc hộp'
    },
    rings: {
      src: 'assets/red-mist-rings.jpg', w: 1024, h: 1024,
      alt: 'Mặt hộp giải mã với ba vòng tròn đồng tâm xoay được ở phía ngoài',
      chapter: 'Ngã ba sương đỏ · Ba vòng tròn'
    },
    oldwoman1: {
      src: 'assets/old-woman-fork.jpg', w: 683, h: 1024,
      alt: 'Bà lão đứng bên ngã ba đường trong màn sương đỏ, lối rẽ bên trái là Cao Bá Quát',
      chapter: 'Ngã ba sương đỏ · Bà lão'
    },
    oldwoman2: {
      src: 'assets/old-woman-fork.jpg', w: 683, h: 1024,
      alt: 'Bà lão đứng bên ngã ba đường trong màn sương đỏ, lối rẽ bên trái là Cao Bá Quát',
      chapter: 'Ngã ba sương đỏ · Bà lão gọi Mai'
    },
    rice: {
      src: 'assets/rice-field-cao-ba-quat.jpg', w: 554, h: 554,
      alt: 'Ruộng lúa quê sau con đường Cao Bá Quát, có người và trâu đang cày',
      chapter: 'Đường Cao Bá Quát · Ruộng đồng'
    },
    chase1: {
      src: 'assets/chase-fork.jpg', w: 1024, h: 576,
      alt: 'Ngã ba Lê Thánh Tông, Nguyễn Huệ, Nam Cao bị nhuộm đỏ bởi sương mù',
      chapter: 'Ngã ba sương đỏ · Bị truy đuổi'
    },
    chase2: {
      src: 'assets/chase-fork.jpg', w: 1024, h: 576,
      alt: 'Ngã ba sương đỏ, ba lối rẽ Lê Thánh Tông, Nguyễn Huệ, Nam Cao',
      chapter: 'Ngã ba sương đỏ · Bị truy đuổi'
    },
    chase3: {
      src: 'assets/chase-fork.jpg', w: 1024, h: 576,
      alt: 'Ngã ba sương đỏ, ba lối rẽ Lê Thánh Tông, Nguyễn Huệ, Nam Cao',
      chapter: 'Ngã ba sương đỏ · Bị truy đuổi'
    },
    carriage: {
      src: 'assets/carriage-choice.jpg', w: 1024, h: 576,
      alt: 'Hai cỗ xe ngựa trước ngã ba: xe ngựa đỏ bên trái và xe ngựa trắng bên phải',
      chapter: 'Ngã ba sương đỏ · Hai cỗ xe ngựa'
    },
    singleRoad: {
      src: 'assets/single-road.jpg', w: 1024, h: 1024,
      alt: 'Một con đường duy nhất dẫn thẳng qua màn sương đỏ',
      chapter: 'Con đường duy nhất'
    },
    cafe: {
      src: 'assets/manamisuzu-cafe.jpg', w: 1024, h: 790,
      alt: 'Mặt tiền tiệm cà phê kính Manamisuzu Akine lúc hoàng hôn',
      chapter: 'Chương 2: Tiệm cà phê của ông: Về trễ. Kết thúc.'
    },
    trap: {
      src: 'assets/red-mist-trap.jpg', w: 1024, h: 576,
      alt: 'Màn sương đỏ bao vây con đường chết, không còn lối thoát',
      chapter: 'Ngã ba sương đỏ · Không lối thoát'
    }
  };

  const ARROWS = {
    fork1: [
      { route: 'left', x: 15, y: 54.5, turn: -74, label: 'Rẽ trái' },
      { route: 'straight', x: 34, y: 66.5, turn: 0, label: 'Đi thẳng' },
      { route: 'right', x: 67, y: 51.5, turn: 68, label: 'Rẽ phải' }
    ],
    oldwoman: [
      { route: 'left', x: 7.2, y: 47.5, turn: -34, label: 'Rẽ trái' },
      { route: 'straight', x: 36.8, y: 42.5, turn: 0, label: 'Đi thẳng' },
      { route: 'right', x: 72.2, y: 47.5, turn: 38, label: 'Rẽ phải' }
    ],
    chase: [
      { route: 'left', x: 24, y: 64.5, turn: -68, label: 'Rẽ trái' },
      { route: 'straight', x: 49.5, y: 69, turn: 0, label: 'Đi thẳng' },
      { route: 'right', x: 75, y: 64.5, turn: 68, label: 'Rẽ phải' }
    ]
  };

  const ARROW_SVG = `<svg viewBox="0 0 80 80" aria-hidden="true">
    <circle cx="40" cy="40" r="35" fill="rgba(35,5,9,.82)" stroke="rgba(255,216,132,.9)" stroke-width="2"/>
    <circle cx="40" cy="40" r="28.5" fill="none" stroke="rgba(255,216,132,.32)" stroke-width="1.2" stroke-dasharray="3 5"/>
    <path d="M40 58V27M28 39L40 24L52 39" fill="none" stroke="#ffe19a" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;

  let active = false;
  let currentStage = '';
  let currentScene = null;
  let transitionLocked = false;
  let sceneTimers = [];
  let carriagePicked = null;
  let carriageSolved = false;
  let dialogueTimer = null;
  let dialogueRun = 0;
  let dialogueState = {
    active: false,
    lines: [],
    index: 0,
    typing: false,
    onDone: null,
    run: 0
  };

  const preloaded = Object.values(SCENES).map(scene => {
    const image = new Image();
    image.src = scene.src;
    return image;
  });
  void preloaded;

  function updateChapter(value) {
    if (window.setStoryChapter) window.setStoryChapter(value);
  }

  function clearSceneTimers() {
    sceneTimers.forEach(id => window.clearTimeout(id));
    sceneTimers = [];
  }

  function fitCanvas(scene) {
    if (!scene) return;
    const viewportWidth = screenEl.clientWidth || window.innerWidth;
    const viewportHeight = screenEl.clientHeight || window.innerHeight;
    const scale = Math.min(viewportWidth / scene.w, viewportHeight / scene.h);
    canvas.style.width = `${Math.max(1, Math.floor(scene.w * scale))}px`;
    canvas.style.height = `${Math.max(1, Math.floor(scene.h * scale))}px`;
  }

  function clearPrompt() {
    prompt.textContent = '';
  }

  function setPrompt(text) {
    prompt.textContent = text || '';
  }

  function clearHotspots() {
    hotspots.innerHTML = '';
  }

  function renderArrows(items) {
    hotspots.innerHTML = items.map(item => `
      <button class="fork-hotspot fork-arrow" type="button" data-action="route" data-route="${item.route}"
        style="left:${item.x}%;top:${item.y}%;--turn:${item.turn}deg" aria-label="${item.label}">
        ${ARROW_SVG}
      </button>`).join('');
  }

  function renderBox() {
    hotspots.innerHTML = `
      <button class="fork-hotspot fork-box-hotspot" type="button" data-action="box"
        aria-label="Mở chiếc hộp trên bàn"></button>`;
  }

  function renderBackArrow() {
    hotspots.innerHTML = `
      <button class="fork-hotspot fork-back-arrow" type="button" data-action="back" aria-label="Quay lại con đường cũ">
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="rgba(35,5,9,.82)" stroke="rgba(255,216,132,.9)" stroke-width="2"/>
          <path d="M53 23C34 21 21 35 21 55M11 44L21 57L33 46" fill="none" stroke="#ffe19a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>Quay lại</span>
      </button>`;
  }

  function renderCarriages() {
    hotspots.innerHTML = `
      <button class="fork-hotspot fork-carriage" type="button" data-action="carriage" data-carriage="red" aria-label="Xe ngựa đỏ"></button>
      <button class="fork-hotspot fork-carriage" type="button" data-action="carriage" data-carriage="white" aria-label="Xe ngựa trắng"></button>`;
  }

  function hideEndCard() {
    endCard.classList.add('is-hidden');
    endCard.classList.remove('is-visible');
  }

  function hideCallChip() {
    callChip.classList.add('is-hidden');
    callChip.classList.remove('is-ringing');
    if (callStatus) callStatus.textContent = 'Đang kết nối…';
  }

  function cancelDialogue() {
    window.clearTimeout(dialogueTimer);
    dialogueRun += 1;
    dialogueState = { active: false, lines: [], index: 0, typing: false, onDone: null, run: dialogueRun };
    dialogue.classList.remove('is-visible');
    screenEl.classList.remove('is-dialogue');
    screenEl.style.pointerEvents = '';
  }

  function closeDialogue() {
    cancelDialogue();
  }

  function finishDialogueTyping() {
    if (!dialogueState.active) return;
    window.clearTimeout(dialogueTimer);
    const current = dialogueState.lines[dialogueState.index];
    if (!current) return;
    dialogueState.typing = false;
    speaker.textContent = current.speaker || '';
    line.textContent = current.text;
    dialogue.classList.add('is-visible');
    nextLabel.textContent = dialogueState.index < dialogueState.lines.length - 1
      ? 'Nhấp để tiếp tục ▸'
      : (dialogueState.lastNext || current.next || 'Nhấp để tiếp tục ▸');
    nextLabel.classList.add('is-ready');
  }

  function typeNextCharacter(index, run) {
    if (run !== dialogueRun || !dialogueState.active) return;
    const current = dialogueState.lines[dialogueState.index];
    if (!current) return;
    if (index >= current.text.length) {
      finishDialogueTyping();
      return;
    }
    line.textContent = current.text.slice(0, index + 1);
    dialogueTimer = window.setTimeout(() => typeNextCharacter(index + 1, run), 27);
  }

  function playDialogueLine(delay, run) {
    const current = dialogueState.lines[dialogueState.index];
    if (!current || !dialogueState.active) return;
    window.clearTimeout(dialogueTimer);
    speaker.textContent = current.speaker || '';
    line.textContent = '';
    nextLabel.textContent = 'Nhấp để bỏ qua ▸';
    nextLabel.classList.remove('is-ready');
    dialogue.classList.remove('is-visible');
    dialogueState.typing = true;
    dialogueTimer = window.setTimeout(() => {
      if (run !== dialogueRun || !dialogueState.active) return;
      dialogue.classList.add('is-visible');
      dialogueTimer = window.setTimeout(() => typeNextCharacter(0, run), 130);
    }, delay);
  }

  function startDialogue(lines, options = {}) {
    window.clearTimeout(dialogueTimer);
    const run = ++dialogueRun;
    dialogueState = {
      active: true,
      lines,
      index: 0,
      typing: true,
      onDone: options.onDone || null,
      lastNext: options.lastNext || '',
      run
    };
    clearHotspots();
    clearPrompt();
    screenEl.classList.add('is-dialogue');
    playDialogueLine(options.delay ?? 180, run);
  }

  function advanceDialogue() {
    if (!dialogueState.active) return false;
    if (dialogueState.typing) {
      finishDialogueTyping();
      return true;
    }
    if (dialogueState.index < dialogueState.lines.length - 1) {
      dialogueState.index += 1;
      playDialogueLine(70, dialogueState.run);
      return true;
    }
    const done = dialogueState.onDone;
    const run = dialogueState.run;
    closeDialogue();
    if (done && run === dialogueRun - 1) done();
    return true;
  }

  function hideStoryOverlays() {
    hideEndCard();
    hideCallChip();
    death.classList.add('is-hidden');
    death.classList.remove('is-visible');
    final.classList.add('is-hidden');
    screenEl.classList.remove('is-collapsing', 'is-dead', 'is-final', 'is-trap');
  }

  function transitionTo(key, options = {}) {
    if (!active) return;
    clearSceneTimers();
    cancelDialogue();
    hideStoryOverlays();
    clearHotspots();
    clearPrompt();

    const scene = SCENES[key];
    if (!scene) return;
    currentScene = scene;
    currentStage = key;
    screenEl.dataset.stage = key;

    if (key !== 'carriage') {
      carriagePicked = null;
      carriageSolved = false;
    }

    if (!options.instant) {
      transitionLocked = true;
      screenEl.classList.add('is-mist');
      mist.classList.remove('is-active');
      void mist.offsetWidth;
      mist.classList.add('is-active');
      sceneTimers.push(window.setTimeout(() => {
        transitionLocked = false;
        screenEl.classList.remove('is-mist');
        mist.classList.remove('is-active');
      }, 560));
    } else {
      transitionLocked = false;
      screenEl.classList.remove('is-mist');
      mist.classList.remove('is-active');
    }

    screenEl.style.setProperty('--fork-bg', `url("${scene.src}")`);
    if (backdrop) backdrop.style.backgroundImage = `url("${scene.src}")`;
    photo.src = scene.src;
    photo.alt = scene.alt;
    fitCanvas(scene);
    updateChapter(scene.chapter);
    enterScene(key);
  }

  function enterScene(key) {
    switch (key) {
      case 'alley':
        startDialogue([{ speaker: 'Bạn', text: 'Trễ thiệt, má ơi.' }], {
          onDone: () => transitionTo('fork1'),
          lastNext: 'Nhấp bất kỳ để qua màn ▸'
        });
        break;

      case 'fork1':
        renderArrows(ARROWS.fork1);
        setPrompt('Chọn một trong ba lối rẽ');
        break;

      case 'fork2':
        renderBox();
        setPrompt('Nhấp vào chiếc hộp trên bàn');
        break;

      case 'rings':
        startDialogue([{ speaker: '', text: 'giải mã bằng cách xoay ba vòng tròn ở phía ngoài.' }], {
          onDone: () => transitionTo('oldwoman1'),
          lastNext: 'Nhấp để bỏ qua ▸'
        });
        break;

      case 'oldwoman1':
        startDialogue([{ speaker: 'Bà lão', text: 'Già đang tìm người.' }], {
          onDone: () => {
            renderArrows(ARROWS.oldwoman);
            setPrompt('Chọn một trong ba lối rẽ');
          }
        });
        break;

      case 'rice':
        startDialogue([
          { speaker: 'Bà lão', text: 'Thị ơi Thị à, Thị rơi bị bà, bà để bà ngửi chứ bà không ăn.' },
          { speaker: 'Bé gái', text: 'Ý, bà gọi mình gọi.' }
        ], {
          onDone: () => {
            renderBackArrow();
            setPrompt('Theo mũi tên quay lại con đường cũ');
          }
        });
        break;

      case 'oldwoman2':
        startDialogue([{ speaker: 'Bà lão', text: 'Mai ơi, về nhà nào. Cảm ơn.' }], {
          onDone: () => {
            renderArrows(ARROWS.oldwoman);
            setPrompt('Chọn một trong ba lối rẽ');
          }
        });
        break;

      case 'chase1':
        startDialogue([{ speaker: 'Bạn', text: 'Mẹ kiếp, có thứ đuổi theo mình.' }], {
          onDone: () => {
            renderArrows(ARROWS.chase);
            setPrompt('Chạy theo một trong ba lối rẽ');
          }
        });
        break;

      case 'chase2':
      case 'chase3':
        renderArrows(ARROWS.chase);
        setPrompt('Chạy theo một trong ba lối rẽ');
        break;

      case 'carriage':
        carriagePicked = null;
        carriageSolved = false;
        renderCarriages();
        setPrompt('Chọn xe ngựa trắng trước, rồi xe ngựa đỏ');
        break;

      case 'singleRoad':
        startDialogue([{ speaker: 'Bạn', text: 'Má ơi, lại dí nữa hả.' }], {
          onDone: () => transitionTo('cafe')
        });
        break;

      case 'cafe':
        startDialogue([{ speaker: 'Bạn', text: 'Thoát rồi, tiệm của ông ở đây.' }], {
          onDone: beginCafeEnding
        });
        break;

      case 'trap':
        startDialogue([{ speaker: '', text: 'Bạn không có cách nào thoát đâu.' }], {
          onDone: startDeathCollapse
        });
        break;

      default:
        break;
    }
  }

  function triggerTrap() {
    if (!active) return;
    transitionTo('trap');
  }

  function handleRoute(route) {
    switch (currentStage) {
      case 'fork1':
        if (route === 'right') transitionTo('fork2');
        else triggerTrap();
        break;

      case 'oldwoman1':
        if (route === 'left') transitionTo('rice');
        else triggerTrap();
        break;

      case 'oldwoman2':
        if (route === 'straight') transitionTo('chase1');
        else triggerTrap();
        break;

      case 'chase1':
        if (route === 'right') transitionTo('chase2');
        else triggerTrap();
        break;

      case 'chase2':
        if (route === 'left') transitionTo('chase3');
        else triggerTrap();
        break;

      case 'chase3':
        if (route === 'straight') transitionTo('carriage');
        else triggerTrap();
        break;

      default:
        break;
    }
  }

  function handleCarriage(color, button) {
    if (carriageSolved || !button) return;
    if (color === 'white') {
      if (carriagePicked === 'white') return;
      carriagePicked = 'white';
      button.classList.add('is-picked');
      button.setAttribute('aria-pressed', 'true');
      button.insertAdjacentHTML('beforeend', '<span class="fork-picked-mark">1</span>');
      setPrompt('Tiếp tục chọn cỗ xe ngựa còn lại');
      return;
    }
    if (color === 'red') {
      if (carriagePicked !== 'white') {
        triggerTrap();
        return;
      }
      carriageSolved = true;
      button.classList.add('is-picked');
      button.setAttribute('aria-pressed', 'true');
      button.insertAdjacentHTML('beforeend', '<span class="fork-picked-mark">2</span>');
      clearPrompt();
      hotspots.querySelectorAll('button').forEach(item => { item.disabled = true; });
      sceneTimers.push(window.setTimeout(() => {
        if (active && currentStage === 'carriage') transitionTo('singleRoad');
      }, 480));
    }
  }

  function handleHotspotClick(event) {
    const button = event.target.closest('[data-action]');
    if (!button || !active || transitionLocked) return;
    if (dialogueState.active) return;
    event.preventDefault();
    event.stopPropagation();
    const action = button.dataset.action;

    if (action === 'route') handleRoute(button.dataset.route);
    else if (action === 'box' && currentStage === 'fork2') transitionTo('rings');
    else if (action === 'back' && currentStage === 'rice') transitionTo('oldwoman2');
    else if (action === 'carriage' && currentStage === 'carriage') handleCarriage(button.dataset.carriage, button);
  }

  function handleScreenClick() {
    if (!active) return;
    if (transitionLocked) return;
    if (currentStage === 'final') {
      if (window.openChapterThree) window.openChapterThree();
      return;
    }
    if (dialogueState.active) {
      advanceDialogue();
      return;
    }
    // Các lựa chọn chỉ được xử lý bởi hotspot tương ứng; nhấp nền không tự động đi tiếp.
  }

  function beginCafeEnding() {
    if (!active || currentStage !== 'cafe') return;
    clearSceneTimers();
    endCard.classList.remove('is-hidden');
    void endCard.offsetWidth;
    endCard.classList.add('is-visible');
    updateChapter('Chương 2: Tiệm cà phê của ông: Về trễ. Kết thúc.');

    sceneTimers.push(window.setTimeout(() => {
      if (!active || currentStage !== 'cafe') return;
      callChip.classList.remove('is-hidden');
      requestAnimationFrame(() => callChip.classList.add('is-ringing'));
      if (callStatus) callStatus.textContent = 'Đang kết nối…';
      updateChapter('Cuộc gọi tới · Đồng chí ơi, về chưa.');
    }, 1500));

    sceneTimers.push(window.setTimeout(() => {
      if (!active || currentStage !== 'cafe') return;
      if (callStatus) callStatus.textContent = 'Đang gọi';
      startDialogue([{ speaker: 'Người gọi', text: 'Đồng chí ơi, về chưa.' }], {
        onDone: showFinalBlack,
        lastNext: 'Nhấp để tắt cảnh ▸',
        delay: 140
      });
    }, 2600));
  }

  function showFinalBlack() {
    if (!active) return;
    clearSceneTimers();
    cancelDialogue();
    clearHotspots();
    clearPrompt();
    hideEndCard();
    hideCallChip();
    currentStage = 'final';
    screenEl.dataset.stage = 'final';
    screenEl.classList.add('is-final');
    final.classList.remove('is-hidden');
    updateChapter('Xém chết.');
  }

  function startDeathCollapse() {
    if (!active) return;
    clearSceneTimers();
    cancelDialogue();
    clearHotspots();
    clearPrompt();
    currentStage = 'dying';
    screenEl.dataset.stage = 'dying';
    screenEl.classList.add('is-collapsing');
    death.classList.remove('is-hidden');
    void death.offsetWidth;
    death.classList.add('is-visible');
    updateChapter('Bạn đã chết.');
    sceneTimers.push(window.setTimeout(() => {
      if (!active) return;
      currentStage = 'dead';
      screenEl.dataset.stage = 'dead';
      screenEl.classList.add('is-dead');
    }, 940));
  }

  function fitCurrentScene() {
    if (!active || !currentScene) return;
    fitCanvas(currentScene);
  }

  function start() {
    clearSceneTimers();
    cancelDialogue();
    active = true;
    transitionLocked = false;
    carriagePicked = null;
    carriageSolved = false;
    screenEl.classList.remove('is-hidden');
    screenEl.classList.remove('is-collapsing', 'is-dead', 'is-final', 'is-mist', 'is-trap');
    hideStoryOverlays();
    if (window.setGameplayHud) window.setGameplayHud(true);
    transitionTo('alley', { instant: true });
  }

  function reset() {
    active = false;
    clearSceneTimers();
    cancelDialogue();
    transitionLocked = false;
    carriagePicked = null;
    carriageSolved = false;
    currentStage = '';
    currentScene = null;
    clearHotspots();
    clearPrompt();
    hideStoryOverlays();
    screenEl.classList.add('is-hidden');
    screenEl.classList.remove('is-mist', 'is-collapsing', 'is-dead', 'is-final', 'is-trap');
    delete screenEl.dataset.stage;
    mist.classList.remove('is-active');
  }

  screenEl.addEventListener('click', handleScreenClick);
  hotspots.addEventListener('click', handleHotspotClick);
  screenEl.addEventListener('keydown', event => {
    if (!active) return;
    if ((event.key === 'Enter' || event.key === ' ') && currentStage === 'final') {
      event.preventDefault();
      if (window.openChapterThree) window.openChapterThree();
      return;
    }
    if ((event.key === 'Enter' || event.key === ' ') && dialogueState.active) {
      event.preventDefault();
      advanceDialogue();
    }
  });
  window.addEventListener('resize', fitCurrentScene);
  window.addEventListener('orientationchange', fitCurrentScene);

  window.startForkScenes = start;
  window.resetForkScenes = reset;
})();
