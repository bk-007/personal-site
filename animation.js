import lottie from 'lottie-web/build/player/lottie_light.js';
import animationData from './chain.json';

const motion = matchMedia('(prefers-reduced-motion: reduce)');
const chain = lottie.loadAnimation({
  container: document.querySelector('#chain'),
  renderer: 'svg',
  animationData,
  autoplay: !motion.matches,
  loop: true
});
motion.addEventListener('change', () => motion.matches ? chain.pause() : chain.play());
