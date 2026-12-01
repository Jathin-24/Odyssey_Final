(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const loader = $('#pageLoader');
  const progress = $('#loaderProgress');
  const cover = $('#transitionCover');
  const body = document.body;
  let transitioning = false;
  let currentStage = 0;
  let currentDay = 1;
  const stages = $$('.island');
  const stagePositions = [
    {top:'10%',left:'14%'},{top:'22%',left:'76%'},{top:'36%',left:'18%'},
    {top:'49%',left:'76%'},{top:'62%',left:'17%'},{top:'75%',left:'76%'},{top:'87%',left:'48%'}
  ];
  const stageCopy = [
    ['Your voyage begins here.','Gather your crew and agree on the mission.'],
    ['Look for the signal.','Ask better questions before you build.'],
    ['Make the hard call.','Choose your user, problem, and first trade-off.'],
    ['The weather changes.','Respond to a surprise without losing your purpose.'],
    ['Build something tangible.','Turn evidence into a prototype people can react to.'],
    ['Find a sustainable course.','Connect value, customers, and a viable business model.'],
    ['Reach your horizon.','Pitch your venture and reflect on what you learned.']
  ];

  // Ship sails across the loading ocean; the progress bar follows its journey.
  let loadStart = performance.now();
  function loadingFrame(now) {
    const ratio = Math.min((now - loadStart) / 2700, 1);
    progress.style.width = `${Math.round(ratio * 100)}%`;
    if (ratio < 1) requestAnimationFrame(loadingFrame);
    else setTimeout(() => loader.classList.add('loaded'), 350);
  }
  window.addEventListener('load', () => requestAnimationFrame(loadingFrame));
  setTimeout(() => loader.classList.add('loaded'), 4300);

  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  function navigateTo(id) {
    const target = document.getElementById(id);
    if (!target) return;
    if (transitioning) return;
    transitioning = true;
    cover.classList.add('active');
    setTimeout(() => {
      target.scrollIntoView({behavior:'instant', block:'start'});
      cover.classList.remove('active');
      setTimeout(() => { transitioning = false; }, 250);
    }, 780);
    setTimeout(() => cover.classList.remove('active'), 1550);
  }

  $$('[data-nav]').forEach(link => {
    link.addEventListener('click', event => {
      const id = link.dataset.nav;
      if (!document.getElementById(id)) return;
      event.preventDefault();
      $('.desktop-nav').classList.remove('open');
      navigateTo(id);
      history.replaceState(null, '', `#${id}`);
    });
  });

  $('#themeToggle').addEventListener('click', () => {
    body.classList.toggle('night');
    const night = body.classList.contains('night');
    $('#themeToggle').setAttribute('aria-label', night ? 'Switch to daytime ocean' : 'Switch to nighttime ocean');
    showToast(night ? 'Night watch: the ocean is settling.' : 'A new morning on the open sea.');
  });

  $('#menuToggle').addEventListener('click', () => $('.desktop-nav').classList.toggle('open'));

  function updateStage(index) {
    currentStage = Math.max(0, Math.min(stages.length - 1, index));
    stages.forEach((stage, i) => {
      stage.classList.toggle('active-island', i === currentStage);
      stage.classList.toggle('visited', i < currentStage);
      stage.style.opacity = i === currentStage ? '1' : i < currentStage ? '.36' : '.16';
      stage.style.pointerEvents = i === currentStage ? 'auto' : 'none';
      stage.style.transform = i === currentStage ? 'scale(1.04)' : 'scale(.88)';
    });
    const ship = $('#mapShip');
    ship.style.top = stagePositions[currentStage].top;
    ship.style.left = stagePositions[currentStage].left;
    $('#stageCount').textContent = String(currentStage + 1).padStart(2, '0');
    $('#mapCaptionTitle').textContent = stageCopy[currentStage][0];
    $('#mapCaptionText').textContent = stageCopy[currentStage][1];
    $('#prevStage').disabled = currentStage === 0;
    $('#nextStage').disabled = currentStage === stages.length - 1;
    $('#prevStage').style.opacity = currentStage === 0 ? '.35' : '1';
    $('#nextStage').style.opacity = currentStage === stages.length - 1 ? '.35' : '1';
    // Change the map's lighting as the two-day voyage progresses.
    if (currentStage >= 3 && currentStage <= 4) body.classList.add('night');
    else body.classList.remove('night');
    if (currentStage === 4) setDay(2, false);
    if (currentStage <= 3) setDay(1, false);
  }

  function setDay(day, moveShip = true) {
    currentDay = day;
    $$('.day-button').forEach(button => button.classList.toggle('active', Number(button.dataset.day) === day));
    // Day 1 has four landmarks; day 2 starts at the fifth.
    const eligible = stages.map((s, i) => ({s, i})).filter(({s}) => Number(s.dataset.day) === day);
    if (moveShip && eligible.length) updateStage(eligible[0].i);
    if (day === 2) {
      body.classList.remove('night');
      $('.voyage-map').style.filter = 'saturate(1.04)';
    } else {
      $('.voyage-map').style.filter = '';
    }
  }
  $$('.day-button').forEach(button => button.addEventListener('click', () => setDay(Number(button.dataset.day))));
  $('#prevStage').addEventListener('click', () => updateStage(currentStage - 1));
  $('#nextStage').addEventListener('click', () => updateStage(currentStage + 1));
  stages.forEach((stage, index) => stage.addEventListener('click', () => updateStage(index)));

  // Wheel-driven progress is intentionally subtle: the page remains normally scrollable.
  let wheelLock = false;
  $('#voyageMap').addEventListener('wheel', event => {
    if (Math.abs(event.deltaY) < 20 || wheelLock) return;
    const rect = $('#voyageMap').getBoundingClientRect();
    if (rect.top < window.innerHeight * .55 && rect.bottom > window.innerHeight * .45) {
      wheelLock = true;
      updateStage(currentStage + (event.deltaY > 0 ? 1 : -1));
      setTimeout(() => wheelLock = false, 650);
    }
  }, {passive:true});

  const modal = $('#registrationModal');
  $('#openRegistration').addEventListener('click', () => {
    modal.classList.add('open');
    setTimeout(() => $('input[name="name"]', modal).focus(), 80);
  });
  $('#closeRegistration').addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', event => { if (event.target === modal) modal.classList.remove('open'); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') modal.classList.remove('open'); });

  $('#registrationForm').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const entries = JSON.parse(sessionStorage.getItem('beyondHorizonDemoRegistrations') || '[]');
    entries.push({...data, createdAt: new Date().toISOString()});
    sessionStorage.setItem('beyondHorizonDemoRegistrations', JSON.stringify(entries));
    $('#formMessage').textContent = `Thanks, ${data.name.split(' ')[0]} — your demo entry is saved in this browser session. This is not an official registration.`;
    form.reset();
    showToast('Demo entry saved for this browser session.');
  });

  // A soft reveal for content as it enters the viewport.
  const revealTargets = $$('.manifesto-grid, .stat-row, .journey-heading, .curveball-visual, .curveball-copy, .details-heading, .detail-card, .faq-list, .register-content');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }), {threshold:.12});
    revealTargets.forEach(target => { target.classList.add('reveal'); observer.observe(target); });
  }
  updateStage(0);
})();
