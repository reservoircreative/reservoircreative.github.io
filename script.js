(() => {
  const stage = document.querySelector('.stage');

  const t = {
    dolly: 0.68,
    logoHold: 4.0,
    lightsOut: 0.90,
    blackGap: 0.55,
    thanksIn: 0.55,
    thanksHold: 3.0,
    thanksOut: 0.65,
    loopGap: 0.90
  };

  const ms = (s) => s * 1000;

  const logoTotal = t.dolly + t.logoHold + t.lightsOut;
  const thanksStart = logoTotal + t.blackGap;
  const thanksTotal = t.thanksIn + t.thanksHold + t.thanksOut;
  const cycleTotal = thanksStart + thanksTotal + t.loopGap;

  let timers = [];

  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function runCycle() {
    clearTimers();

    stage.classList.remove('play-logo', 'play-thanks');
    void stage.offsetWidth;

    stage.classList.add('play-logo');

    timers.push(setTimeout(() => {
      stage.classList.add('play-thanks');
    }, ms(thanksStart)));

    timers.push(setTimeout(runCycle, ms(cycleTotal)));
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stage.classList.add('play-logo');
  } else {
    runCycle();

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) runCycle();
    });
  }
})();