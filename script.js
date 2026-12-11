const video = document.getElementById('heroVideo');
const soundBtn = document.getElementById('soundToggle');
const soundLabel = soundBtn.querySelector('.sound-label');
const progress = document.getElementById('progress');
const toTop = document.getElementById('toTop');
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
const introVoice = document.getElementById('introVoice');
const heroCta = document.querySelector('.hero-cta');

let voiceOn = false;

function updateSoundButton() {
  soundBtn.setAttribute('aria-pressed', String(voiceOn));
  soundLabel.textContent = voiceOn ? '重播问候语' : '播放问候语';
}

function playIntroVoice() {
  introVoice.volume = 1;
  introVoice.currentTime = 0;
  introVoice.play().then(() => {
    voiceOn = true;
    updateSoundButton();
  }).catch(() => {
    voiceOn = false;
    updateSoundButton();
  });
}

soundBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  playIntroVoice();
});

/* 点击 "Explore my work" 按钮播放 hello, I'm Eleri（保留跳转到 About 的锚点行为） */
if (heroCta) {
  heroCta.addEventListener('click', () => {
    playIntroVoice();
  });
}

introVoice.addEventListener('ended', () => {
  voiceOn = false;
  updateSoundButton();
});

video.play().catch(() => {});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    nav.querySelectorAll('a').forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + id);
    });
  });
}, { threshold: 0.35 });

document.querySelectorAll('section[id]').forEach((section) => sectionObserver.observe(section));

window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  toTop.classList.toggle('show', window.scrollY > 600);
});

menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* Image lightbox */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const zoomImages = Array.from(document.querySelectorAll('main img'));
let currentImageIndex = 0;

zoomImages.forEach((img, index) => {
  img.classList.add('zoomable');
  img.setAttribute('tabindex', '0');
  img.setAttribute('role', 'button');
  img.setAttribute('aria-label', 'Click to enlarge image ' + (index + 1));

  const open = () => openLightbox(index);
  img.addEventListener('click', open);
  img.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      open();
    }
  });
});

function openLightbox(index) {
  currentImageIndex = (index + zoomImages.length) % zoomImages.length;
  const img = zoomImages[currentImageIndex];
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt || 'Portfolio image';
  lightboxCaption.textContent = img.closest('section')?.querySelector('h2')?.textContent.trim() || 'Eleri Portfolio';
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
  lightboxImg.src = '';
}

function showImage(step) {
  openLightbox(currentImageIndex + step);
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => showImage(-1));
lightboxNext.addEventListener('click', () => showImage(1));
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
  if (!lightbox.classList.contains('open')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') showImage(-1);
  if (event.key === 'ArrowRight') showImage(1);
});
