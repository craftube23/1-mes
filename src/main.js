import { photos } from './photos.js';
import { nextIndex, prevIndex, formatIndicator, placeholderUrl } from './slider.js';
import { swipeDirection, keyDirection } from './swipe.js';
import { loadingSteps, iconForStep, progressPercent } from './loading.js';
import { heartStyle, HEART_LIFETIME_MS, HEART_INTERVAL_MS } from './hearts.js';
import { toggleMusicState, PAUSE_ICON } from './music.js';

const loadingScreen = document.getElementById('loadingScreen');
const loadingText = document.getElementById('loadingText');
const loadingIcon = document.getElementById('loadingIcon');
const progressFill = document.getElementById('progressFill');
const mainContent = document.getElementById('mainContent');

const polaroidImg = document.getElementById('polaroidImg');
const polaroidCaption = document.getElementById('polaroidCaption');
const polaroid = document.getElementById('polaroid');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const slideIndicator = document.getElementById('slideIndicator');
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
const heartsContainer = document.getElementById('heartsContainer');

let currentLoadingStep = 0;
let currentSlide = 0;
let isPlaying = false;
const totalSlides = photos.length;

function runLoadingSequence() {
    const interval = setInterval(() => {
        if (currentLoadingStep < loadingSteps.length) {
            loadingText.textContent = loadingSteps[currentLoadingStep];
            progressFill.style.width = `${progressPercent(currentLoadingStep)}%`;
            loadingIcon.textContent = iconForStep(currentLoadingStep);
            currentLoadingStep++;
        } else {
            clearInterval(interval);
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                mainContent.style.opacity = '1';
                mainContent.style.transition = 'opacity 1s ease';
            }, 1000);
        }
    }, 1200);
}

window.addEventListener('load', runLoadingSequence);

function tryPlayMusic() {
    bgMusic.play().then(() => {
        isPlaying = true;
        musicBtn.classList.add('playing');
        musicBtn.querySelector('.play-icon').textContent = PAUSE_ICON;
    }).catch(() => {
        console.log('Autoplay bloqueado, esperando interacción del usuario');
    });
}

window.addEventListener('load', tryPlayMusic);

document.addEventListener('click', () => {
    if (!isPlaying) tryPlayMusic();
}, { once: true });

document.addEventListener('touchstart', () => {
    if (!isPlaying) tryPlayMusic();
}, { once: true });

function updateSlide() {
    const photo = photos[currentSlide];

    polaroid.style.opacity = '0';
    polaroid.style.transform = 'rotate(-2deg) scale(0.95)';

    setTimeout(() => {
        polaroidImg.src = photo.src;
        polaroidImg.onerror = function () {
            this.src = placeholderUrl(currentSlide);
        };
        polaroidCaption.textContent = photo.caption;
        slideIndicator.textContent = formatIndicator(currentSlide, totalSlides);

        polaroid.style.opacity = '1';
        polaroid.style.transform = 'rotate(-2deg) scale(1)';
    }, 200);
}

function nextSlide() {
    currentSlide = nextIndex(currentSlide, totalSlides);
    updateSlide();
}

function prevSlide() {
    currentSlide = prevIndex(currentSlide, totalSlides);
    updateSlide();
}

function move(direction) {
    if (direction === 'next') nextSlide();
    else if (direction === 'prev') prevSlide();
}

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

let touchStartX = 0;

polaroid.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

polaroid.addEventListener('touchend', (e) => {
    move(swipeDirection(touchStartX, e.changedTouches[0].screenX));
});

document.addEventListener('keydown', (e) => {
    move(keyDirection(e.key));
});

musicBtn.addEventListener('click', () => {
    const state = toggleMusicState(isPlaying);

    if (state.action === 'pause') {
        bgMusic.pause();
        musicBtn.classList.remove('playing');
    } else {
        bgMusic.play().catch(() => {
            console.log('Autoplay bloqueado, usuario debe interactuar primero');
        });
        musicBtn.classList.add('playing');
    }

    musicBtn.querySelector('.play-icon').textContent = state.icon;
    isPlaying = state.isPlaying;
});

function createHeart() {
    const heart = document.createElement('div');
    const style = heartStyle();

    heart.className = 'heart';
    heart.innerHTML = style.emoji;
    heart.style.left = style.left;
    heart.style.animationDuration = style.animationDuration;
    heart.style.fontSize = style.fontSize;
    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, HEART_LIFETIME_MS);
}

setInterval(createHeart, HEART_INTERVAL_MS);

updateSlide();
