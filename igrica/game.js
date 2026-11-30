(() => {
  const summary = document.querySelector('.timeline-readout');
  const tasks = document.querySelectorAll('.milestone-tasks .task-status');
  if (summary && tasks.length) {
    const meter = summary.querySelector('.timeline-meter');
    const key = summary.querySelector('.timeline-key');
    const states = [['done', 'Završeno'], ['active', 'U toku'], ['planned', 'Planirano']];
    for (const [state, label] of states) {
      const count = Array.from(tasks).filter(task => task.classList.contains('status-' + state)).length;
      if (state === 'done') summary.querySelector('[data-completed]').textContent = count + ' / ' + tasks.length;
      const item = document.createElement('span');
      item.className = 'status-' + state;
      item.textContent = label + ' · ' + count;
      key.append(item);
      for (let i = 0; i < count; i++) {
        const segment = document.createElement('i');
        segment.className = item.className;
        meter.append(segment);
      }
    }
    summary.hidden = false;
  }

  // Unesi pune URL adrese profila. Prazno polje ostavlja karticu neaktivnom.
  const MEDIA_URLS = {
    youtube: 'https://www.youtube.com/channel/UCSE_VmHStXz35PAXVsmA34w',
    instagram: '',
    tiktok: 'https://www.tiktok.com/@thelastration.bunker'
  };

  for (const card of document.querySelectorAll('[data-network]')) {
    const value = MEDIA_URLS[card.dataset.network].trim();
    if (!value) continue;
    try {
      const url = new URL(value);
      if (!['https:', 'http:'].includes(url.protocol)) continue;
      card.href = url.href;
      card.removeAttribute('aria-disabled');
    } catch {
      // Neispravna adresa ostavlja samo ovu karticu neaktivnom.
    }
  }

  // YouTube link za zvaničnu najavu.
  const OFFICIAL_TRAILER_URL = 'https://www.youtube.com/watch?v=NoKU7ZDVWEU';

  const button = document.getElementById('official-trailer');
  if (!button || !OFFICIAL_TRAILER_URL.trim()) return;

  try {
    const url = new URL(OFFICIAL_TRAILER_URL);
    const isYouTube = ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be'].includes(url.hostname);
    if (url.protocol !== 'https:' || !isYouTube) return;
    button.href = url.href;
    button.removeAttribute('aria-disabled');
    button.removeAttribute('title');
  } catch {
    // Dugme ostaje neaktivno dok se ne unese ispravna YouTube adresa.
  }
})();
