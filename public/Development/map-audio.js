export const musicAssetVersion='2.25.2';
import { trackVolumeScale } from './game-config.js';
export { trackVolumeScale } from './game-config.js';
// Stream only the current and fading-out music; never decode whole long tracks.
export const mapTracks = {
  first: 'stage 1 - Feverdream.mp3',
  second: 'stage 2 - PAN PAKA PANNNNNNNNN!!!!!!!!!!!!!!!!!!!!!!!!!.mp3',
  third: 'Stage 3 - new years.mp3',
  fourth: 'stage 4 - USAGI FLAP.mp3'
};

// Existing stages only; the supplied secret-area track is intentionally unassigned.
export const secondaryMapTracks = {
  first: 'alt music/Playarea 1.mp3',
  second: 'alt music/Playarea 2.mp3',
  third: 'alt music/Playarea 3.mp3',
  fourth: 'alt music/playarea 4.mp3'
};

// Per-track source volume at 100% on the master slider.


/** Manage gesture-started looping music, volume, and map-change crossfades. */
export function createMapAudio(initialMap, { menu = false } = {}) {
  const slider = document.querySelector('#music-volume');
  const soundtrackToggle = document.querySelector('#music-soundtrack-toggle');
  const output = document.querySelector('#music-volume-value');
  const button = document.querySelector('#music-toggle');
  const status = document.querySelector('#music-status');
  const fadeDuration = 900; // EDIT milliseconds to match the checkerboard ripple.
  const tracks = new Map();
  let mapId = initialMap;
  let menuActive = menu;
  let shopActive = false;
  let gameOverActive = false;
  let secondary = false;

  /** Resolve the selected stage within its soundtrack bank. */
  function selectedTrack() {
    if(gameOverActive)return {id:'menu:gameover',file:'gameover.mp3'};
    if(menuActive&&shopActive)return {id:'menu:shop',file:'shop.mp3'};
    if(menuActive)return {id:secondary?'menu:main:secondary':'menu:main',file:secondary?'alt music/main.mp3':'main.mp3'};
    const file = (secondary ? secondaryMapTracks : mapTracks)[mapId];
    return { id: `${secondary ? 'secondary' : 'default'}:${mapId}`, file };
  }
  let volume = Number(slider.value) / 100;
  let enabled = true;
  let unlocked = false;
  let disposed = false;
  let suspended=false;
  let blocked = false;

  /** Stop, rewind, and release the media source once its fade has finished. */
  function stopTrack(id, track) {
    track.audio.pause();
    track.audio.currentTime = 0;
    track.audio.removeAttribute('src');
    track.audio.load();
    tracks.delete(id);
  }

  /** Start only the selected map track, fading every previous one toward silence. */
  function selectTrack() {
    for (const track of tracks.values()) {
      track.from = track.gain;
      track.target = 0;
      track.elapsed = 0;
    }
    if (!unlocked || !enabled || disposed || suspended) return;
    const selection = selectedTrack();
    if (!selection.file) return;
    let track = tracks.get(selection.id);
    if (!track) {
      const audio = new Audio();
      audio.preload = 'none';
      audio.loop = true;
      audio.volume = 0;
      audio.src = `../Audio/${selection.file.split('/').map(encodeURIComponent).join('/')}?v=${musicAssetVersion}`;
      track = { audio, gain: 0, from: 0, target: 1, elapsed: 0, volumeScale: selection.id.startsWith('menu:') ? 1 : trackVolumeScale[mapId] };
      tracks.set(selection.id, track);
      const trackId = selection.id;
      audio.addEventListener('error', () => {
        if (selectedTrack().id === trackId) status.textContent = `Could not load ${selection.file}.`;
      });
    }
    track.from = track.gain;
    track.target = 1;
    track.elapsed = 0;
    const selectedId = selection.id;
    track.audio.play().then(() => {
      if (selectedTrack().id === selectedId && enabled) {
        blocked = false;
        status.textContent = selection.file;
      }
    }).catch(() => {
      if (selectedTrack().id === selectedId) {
        blocked = true;
        button.textContent = 'Play music';
        status.textContent = 'Press Play music to enable audio.';
      }
    });
  }

  /** Crossfade to a new map without keeping inactive long recordings playing. */
  function setMap(id) {
    if (!mapTracks[id] || id === mapId) return;
    mapId = id;
    if(!menuActive&&!gameOverActive)selectTrack();
  }

  /** Advance smooth gains and unload tracks that are no longer in use. */
  function update(delta) {
    if(suspended)return;
    for (const [id, track] of tracks) {
      track.elapsed += delta * 1000;
      const t = Math.min(1, track.elapsed / fadeDuration);
      const eased = t * t * (3 - 2 * t);
      track.gain = track.from + (track.target - track.from) * eased;
      track.audio.volume = Math.max(0, Math.min(1, volume * track.volumeScale * track.gain));
      if (t === 1 && track.target === 0) stopTrack(id, track);
    }
  }

  /** Honor browser audio activation by starting on the first user gesture. */
  function unlock(event) {
    if (event.target?.closest?.('#music-toggle')) return;
    if (unlocked || disposed) return;
    unlocked = true;
    selectTrack();
  }
  document.addEventListener('pointerdown', unlock, { once: true });
  window.addEventListener('keydown', unlock, { once: true, capture: true });

  slider.addEventListener('input', () => {
    volume = Number(slider.value) / 100;
    output.textContent = `${slider.value}%`;
    slider.style.setProperty('--volume-fill', `${slider.value}%`);
    for (const track of tracks.values()) track.audio.volume = volume * track.volumeScale * track.gain;
  });
  soundtrackToggle.addEventListener('click', () => {
    secondary = !secondary;
    soundtrackToggle.textContent = secondary ? 'Audio: Secondary' : 'Audio: Default';
    soundtrackToggle.setAttribute('aria-pressed', String(secondary));
    // This explicit gesture also unlocks playback, preserving the mute/pause setting.
    unlocked = true;
    if(!gameOverActive&&!(menuActive&&shopActive))selectTrack();
  });
  button.addEventListener('click', () => {
    // The first explicit click enables playback; later clicks toggle it.
    if (!unlocked || blocked) { unlocked = true; enabled = true; blocked = false; }
    else enabled = !enabled;
    button.textContent = enabled ? 'Pause music' : 'Play music';
    button.setAttribute('aria-pressed', String(enabled));
    selectTrack();
  });

  /** Release every track immediately when leaving the preview. */
  function stopAll() {
    disposed = true;
    for (const [id, track] of tracks) stopTrack(id, track);
  }
  window.addEventListener('pagehide', stopAll);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    // Animation frames may pause in background tabs: don't leave old music playing.
    for (const [id, track] of tracks) {
      if (track.target === 0) stopTrack(id, track);
    }
  });
  output.textContent = `${slider.value}%`;
  function setMenu(active){if(menuActive===Boolean(active))return;menuActive=Boolean(active);selectTrack();}
  function setSuspended(value){suspended=Boolean(value);for(const track of tracks.values()){if(suspended)track.audio.pause();else if(enabled&&track.target>0)track.audio.play().catch(()=>{});}}
  function setShop(active){if(shopActive===Boolean(active))return;shopActive=Boolean(active);if(menuActive)selectTrack();}
  function setGameOver(active){if(gameOverActive===Boolean(active))return;gameOverActive=Boolean(active);selectTrack();}
  return { setMap, setMenu, setShop, setGameOver, update, stopAll, setSuspended };
}
