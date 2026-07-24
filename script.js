(() => {
  const stage = document.querySelector('.stage');

  const seconds = {
    dolly: 0.72,
    logoHold: 4.0,
    lightsOut: 0.85,
    blackGap: 0.55,
    thanksIn: 0.55,
    thanksHold: 3.0,
    thanksOut: 0.65,
    loopGap: 0.9
  };

  const ms = (value) => value * 1000;

  const logoTotal =
    seconds.dolly +
    seconds.logoHold +
    seconds.lightsOut;

  const thanksStart =
    logoTotal +
    seconds.blackGap;

  const thanksTotal =
    seconds.thanksIn +
    seconds.thanksHold +
    seconds.thanksOut;

  const cycleTotal =
    thanksStart +
    thanksTotal +
    seconds.loopGap;

  let timers = [];

  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function restartAnimations() {
    stage.classList.remove('play-logo', 'play-thanks');

    // Force reflow so CSS animations restart from frame zero.
    void stage.offsetWidth;

    stage.classList.add('play-logo');

    timers.push(setTimeout(() => {
      stage.classList.add('play-thanks');
    }, ms(thanksStart)));

    timers.push(setTimeout(() => {
      runCycle();
    }, ms(cycleTotal)));
  }

  function runCycle() {
    clearTimers();
    restartAnimations();
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stage.classList.add('play-logo');
    return;
  }

  runCycle();

  // Avoid timers drifting if the tab sits in the background.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      runCycle();
    }
  });
})();
