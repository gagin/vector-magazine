(() => {
  const progress = document.querySelector('.reading-progress span');
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    if (progress) progress.style.transform = `scaleX(${ratio})`;
  };
  updateProgress();
  addEventListener('scroll', updateProgress, { passive: true });
  addEventListener('resize', updateProgress);

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((node) => node.classList.add('visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((node) => observer.observe(node));
  }

  const lensLinks = [...document.querySelectorAll('.lens-nav a')];
  const lensSections = lensLinks
    .map((link) => document.querySelector(link.hash))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const lensObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        lensLinks.forEach((link) => {
          const active = link.hash === `#${entry.target.id}`;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-20% 0px -65% 0px' });
    lensSections.forEach((section) => lensObserver.observe(section));
  }

  const previousButton = document.querySelector('[data-issue-prev]');
  const nextButton = document.querySelector('[data-issue-next]');
  const issueStops = [
    document.querySelector('.hero'),
    document.querySelector('#claim'),
    document.querySelector('#surface'),
    document.querySelector('#backstage'),
    document.querySelector('#afterlife'),
    document.querySelector('#costco'),
    document.querySelector('#mutation'),
    document.querySelector('#system'),
    document.querySelector('.ending')
  ].filter(Boolean);

  const currentStopIndex = () => {
    const marker = window.scrollY + (window.innerHeight * 0.35);
    let current = 0;
    issueStops.forEach((stop, index) => {
      if (stop.offsetTop <= marker) current = index;
    });
    return current;
  };

  const updateIssueControls = () => {
    const current = currentStopIndex();
    if (previousButton) previousButton.disabled = current === 0;
    if (nextButton) nextButton.disabled = current === issueStops.length - 1;
  };

  const goToIssueStop = (direction) => {
    const targetIndex = Math.max(0, Math.min(issueStops.length - 1, currentStopIndex() + direction));
    issueStops[targetIndex].scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  previousButton?.addEventListener('click', () => goToIssueStop(-1));
  nextButton?.addEventListener('click', () => goToIssueStop(1));
  addEventListener('scroll', updateIssueControls, { passive: true });
  addEventListener('resize', updateIssueControls);
  addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLSelectElement) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      goToIssueStop(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  updateIssueControls();

  const demo = document.querySelector('[data-balance-demo]');
  if (!demo) return;

  const modeButtons = demo.querySelectorAll('[data-mode]');
  const available = demo.querySelector('[data-available]');
  const meaning = demo.querySelector('[data-meaning]');
  const buy = demo.querySelector('[data-buy]');
  let mode = 'bank';
  let spent = false;

  const meanings = {
    bank: 'A new debit will appear in the account you guard.',
    platform: 'The credit has already crossed into this system; spending it feels like allocation.'
  };

  const render = () => {
    modeButtons.forEach((button) => button.classList.toggle('active', button.dataset.mode === mode));
    available.textContent = spent ? '$72' : '$100';
    buy.disabled = spent;
    buy.textContent = spent ? 'Purchased' : 'Buy the same object';
    meaning.textContent = spent
      ? (mode === 'bank' ? 'The bank balance records a fresh loss of $28.' : 'The store balance records $72 left to use here.')
      : meanings[mode];
  };

  const selectMode = (button) => {
    mode = button.dataset.mode;
    spent = false;
    render();
  };

  const purchase = () => {
    spent = true;
    render();
  };

  modeButtons.forEach((button) => {
    button.addEventListener('click', () => selectMode(button));
    button.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
        event.preventDefault();
        selectMode(button);
      }
    });
  });

  buy.addEventListener('click', purchase);
  buy.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
      event.preventDefault();
      purchase();
    }
  });
  render();
})();
