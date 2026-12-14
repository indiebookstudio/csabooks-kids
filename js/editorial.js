/* Home character motion and the construction illustration gallery. */
(() => {
  const stage = document.querySelector('.stage-home');
  if (stage) {
    initFeltling(stage, stage.querySelector('.stage-art'),
      matchMedia('(prefers-reduced-motion: reduce)'), matchMedia('(hover: hover) and (pointer: fine)'));
  }

  const gallery = document.querySelector('[data-gallery]');
  if (gallery) {
    const slides = [['benny', 'Benny'], ['rudy', 'Rudy'], ['leo', 'Leo'], ['nina', 'Nina']];
    const photo = gallery.querySelector('img');
    const controls = gallery.querySelector('.construction-gallery-controls');
    const dots = slides.map((_, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'construction-gallery-dot';
      button.addEventListener('click', () => {
        pause();
        show(index);
      });
      controls.append(button);
      return button;
    });
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let active = 0;
    let paused = false;
    let hovered = false;
    let timer;

    function updateDots() {
      const region = gallery.getAttribute('aria-label');
      dots.forEach((button, index) => {
        button.setAttribute('aria-label', `${region} ${index + 1} / ${dots.length}`);
        if (index === active) button.setAttribute('aria-current', 'true');
        else button.removeAttribute('aria-current');
      });
    }
    function show(index) {
      active = (index + slides.length) % slides.length;
      const [asset, name] = slides[active];
      const base = 'assets/editorial/cantiere-' + asset + '-';
      photo.srcset = base + '520.webp 520w, ' + base + '1040.webp 1040w, ' + base + '1920.webp 1920w';
      photo.src = base + '520.webp';
      photo.alt = name;
      updateDots();
    }
    function pause() {
      paused = true;
      schedule();
    }
    function schedule() {
      clearInterval(timer);
      if (!paused && !hovered && !document.hidden && !reduced.matches) {
        timer = setInterval(() => show(active + 1), 5200);
      }
    }
    controls.hidden = false;
    gallery.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') {
        hovered = true;
        schedule();
      }
    });
    gallery.addEventListener('pointerleave', () => {
      hovered = false;
      schedule();
    });
    gallery.addEventListener('focusin', pause);
    gallery.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      pause();
      show(active + (event.key === 'ArrowLeft' ? -1 : 1));
      if (controls.contains(event.target)) dots[active].focus();
    });
    reduced.addEventListener('change', schedule);
    document.addEventListener('visibilitychange', schedule);
    window.addEventListener('csa-language-changed', updateDots);
    document.addEventListener('DOMContentLoaded', updateDots);
    updateDots();
    schedule();
    const frame = photo.parentElement;
    let touchStart;
    frame.addEventListener('pointerdown', event => {
      if (event.pointerType === 'touch' && event.isPrimary) touchStart = [event.clientX, event.clientY];
    });
    frame.addEventListener('pointercancel', () => { touchStart = null; });
    frame.addEventListener('pointerup', event => {
      if (!touchStart || !event.isPrimary) return;
      const dx = event.clientX - touchStart[0];
      const dy = event.clientY - touchStart[1];
      touchStart = null;
      if (Math.abs(dx) >= 38 && Math.abs(dx) > Math.abs(dy)) {
        pause();
        show(active + (dx < 0 ? 1 : -1));
      }
    });
  }

  function initFeltling(stage, art, reduced, hovers) {
    const video = document.createElement('video');
    video.className = 'feltling-video';
    video.muted = true;
    video.playsInline = true;
    video.preload = 'none';
    video.disablePictureInPicture = true;
    let previousX = null;
    let targetTime = 0;
    let touchOrigin = null;

    function loadVideo() {
      if (video.hasAttribute('src')) return;
      video.preload = 'auto';
      video.src = 'assets/editorial/feltling/rotazione.mp4';
    }

    function seek() {
      if (reduced.matches || !hovers.matches || video.seeking || video.readyState < 2) return;
      if (Math.abs(video.currentTime - targetTime) >= 1 / 48) video.currentTime = targetTime;
    }

    video.addEventListener('loadeddata', () => {
      if (!reduced.matches && hovers.matches) art.classList.add('feltling-playing');
    });
    video.addEventListener('seeked', seek);
    video.addEventListener('error', () => art.classList.remove('feltling-playing'));
    video.addEventListener('ended', () => art.classList.remove('feltling-playing'));

    stage.addEventListener('pointermove', (event) => {
      if (reduced.matches || !hovers.matches || event.pointerType !== 'mouse') return;
      loadVideo();
      const lastX = previousX;
      previousX = event.clientX;
      if (lastX === null || !Number.isFinite(video.duration)) return;
      const delta = (event.clientX - lastX) / window.innerWidth;
      targetTime = Math.max(0, Math.min(video.duration - 1 / 30, targetTime + delta * video.duration * 0.8));
      seek();
    }, { passive: true });
    stage.addEventListener('pointerleave', () => { previousX = null; });

    art.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'touch') touchOrigin = [event.clientX, event.clientY];
    }, { passive: true });
    art.addEventListener('pointercancel', () => { touchOrigin = null; });
    art.addEventListener('pointerup', (event) => {
      const origin = touchOrigin;
      touchOrigin = null;
      if (!origin || event.pointerType !== 'touch' || reduced.matches) return;
      if (Math.hypot(event.clientX - origin[0], event.clientY - origin[1]) > 10) return;
      loadVideo();
      if (video.ended) video.currentTime = 0;
      video.play().then(() => art.classList.add('feltling-playing')).catch(() => {});
    }, { passive: true });

    const updateMotion = () => {
      if (reduced.matches) {
        video.pause();
        art.classList.remove('feltling-playing');
      } else if (hovers.matches && video.readyState >= 2) {
        art.classList.add('feltling-playing');
      }
    };
    reduced.addEventListener('change', updateMotion);
    hovers.addEventListener('change', updateMotion);

    art.append(video);
  }

})();
