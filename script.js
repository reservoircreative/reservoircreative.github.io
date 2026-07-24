(() => {
  const stage = document.querySelector('.stage');

  const t = {
    dolly: 0.72,
    hold: 4.0,
    fade: 0.90,
    blackGap: 0.55,
    thanksIn: 0.50,
    thanksHold: 3.0,
    thanksOut: 0.60,
    loopGap: 0.90
  };

  const ms = s => s * 1000;
  const sceneEnd = t.dolly + t.hold + t.fade;
  const thanksStart = sceneEnd + t.blackGap;
  const thanksEnd = t.thanksIn + t.thanksHold + t.thanksOut;
  const cycle = thanksStart + thanksEnd + t.loopGap;

  let timers = [];

  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function run() {
    clearTimers();
    stage.classList.remove('play-scene', 'play-thanks');
    void stage.offsetWidth;

    stage.classList.add('play-scene');

    timers.push(setTimeout(() => {
      stage.classList.add('play-thanks');
    }, ms(thanksStart)));

    timers.push(setTimeout(run, ms(cycle)));
  }

  run();

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) run();
  });
})();
