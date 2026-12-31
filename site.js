{
  // The day the app is live, set this to
  // 'https://play.google.com/store/apps/details?id=com.buckybanaz.parchidhap'
  // and every button and the closing section change by themselves.
  const PLAY_URL = '';

  const $ = s => document.querySelector(s), all = s => document.querySelectorAll(s);
  if (PLAY_URL) {
    all('[data-play]').forEach(a => { a.href = PLAY_URL; });
    all('[data-word],[data-word2]').forEach(e => { e.textContent = 'Google Play se lo'; });
    if ($('[data-end]')) {
      $('[data-end]').textContent = 'Parchi baant do, khel shuru!';
      $('[data-endp]').textContent = 'Free hai, ads nahi hain, login nahi chahiye.';
    }
  }

  const sounds = {};
  const play = name => {
    const a = sounds[name] ??= new Audio(`media/${name}.mp3`);
    a.currentTime = 0;
    a.play().catch(() => {});
  };
  all('[data-voice]').forEach(b => b.addEventListener('click', () => play(b.dataset.voice)));

  const pile = $('#dhap');
  if (pile) {
    const colours = ['#ffb31a', '#fcf6e3', '#12a594', '#ff4338', '#d81b60'];
    for (let i = 0; i < 26; i++) {
      const c = document.createElement('i'), turn = i / 26 * 6.283, far = 120 + i * 37 % 110;
      c.style.cssText = `background:${colours[i % 5]};--x:${Math.cos(turn) * far}px;--y:${Math.sin(turn) * far}px;--r:${i * 97 % 540}deg`;
      pile.append(c);
    }
    const lines = ['Pehla haath! +1000', 'Phir se? +1000', 'Asli maza doston ke saath hai!'];
    let hits = 0, timer;
    pile.addEventListener('click', () => {
      pile.classList.remove('hit');
      void pile.offsetWidth; // restarts the animation
      pile.classList.add('hit');
      play('slap');
      if (hits % 3 === 0) play('dhap');
      $('#score span').textContent = lines[hits++ % 3];
      clearTimeout(timer);
      timer = setTimeout(() => pile.classList.remove('hit'), 1300);
    });
  }

  const shots = $('#shots');
  if (shots) {
    const step = d => shots.scrollBy({ left: d * (shots.firstElementChild.offsetWidth + 26), behavior: 'smooth' });
    $('#prev').addEventListener('click', () => step(-1));
    $('#next').addEventListener('click', () => step(1));
  }

  const film = $('#film');
  if (film && matchMedia('(max-width:640px)').matches) {
    film.poster = 'img/poster-tall.webp';
    film.src = 'media/video-tall.mp4';
  }
}
