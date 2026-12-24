// Hero video: respect reduced motion, and let people pause it.
const heroVideo = document.querySelector('.hero video');
const videoButton = document.querySelector('.video-toggle');
function showVideoState() {
  videoButton.setAttribute('aria-label', heroVideo.paused ? 'Play background video' : 'Pause background video');
  videoButton.querySelector('i').className = 'fas ' + (heroVideo.paused ? 'fa-play' : 'fa-pause');
}
heroVideo.addEventListener('play', showVideoState);
heroVideo.addEventListener('pause', showVideoState);
videoButton.addEventListener('click', () => heroVideo.paused ? heroVideo.play() : heroVideo.pause());
if (matchMedia('(prefers-reduced-motion: reduce)').matches) heroVideo.pause();
else heroVideo.play().catch(showVideoState);
showVideoState();
