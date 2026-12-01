const memories = [
  { group: 'home', title: 'The steppe', text: 'A horizon so wide that distance feels like freedom.', x: .13, y: .56 },
  { group: 'home', title: 'Familiar voices', text: 'A language can make an unfamiliar room feel like home.', x: .23, y: .39 },
  { group: 'home', title: 'Winter', text: 'Cold air and warm rooms. The contrast becomes a memory.', x: .27, y: .66 },
  { group: 'home', title: 'The table', text: 'Food is an invitation to stay a little longer.', x: .37, y: .51 },
  { group: 'here', title: 'Arrival', text: 'A new city begins as a collection of unfamiliar sounds.', x: .63, y: .58 },
  { group: 'here', title: 'Neon', text: 'Light reflects from windows, and a place slowly becomes recognizable.', x: .72, y: .36 },
  { group: 'here', title: 'A new language', text: 'Every new word is a small bridge toward another person.', x: .78, y: .71 },
  { group: 'here', title: 'The call', text: 'A voice travels across borders in seconds, even when a person cannot.', x: .88, y: .51 }
];
const groups = {
  home: { label: 'Home / Kazakhstan', color: [243, 195, 134] },
  here: { label: 'Here / Shanghai', color: [145, 223, 216] },
  personal: { label: 'Your memory', color: [212, 184, 255] }
};
const edges = [[0, 1], [0, 2], [1, 3], [2, 3], [4, 5], [4, 6], [5, 7], [6, 7]];
const storageKey = 'bhh-memories';
const maxPersonal = 40;
const discovered = new Set();
const element = (id) => document.getElementById(id);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const host = element('sky');
let activeMemory = null;
let selectedAt = 0;
let audio = null;
let soundEnabled = false;
let personal = [];
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(saved)) personal = saved.filter((entry) => typeof entry === 'string').slice(0, maxPersonal);
} catch {
  personal = [];
}
const memoryButtons = memories.map((memory) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = memory.title;
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => reveal(memory));
  element('memory-buttons').append(button);
  return button;
});

async function playTone(index) {
  if (!soundEnabled || !window.AudioContext) return;
  try {
    audio ??= new AudioContext();
    await audio.resume();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    const now = audio.currentTime;
    oscillator.frequency.value = [220, 261.63, 293.66, 329.63, 392, 440, 493.88, 523.25][index];
    gain.gain.setValueAtTime(.001, now);
    gain.gain.exponentialRampToValueAtTime(.11, now + .06);
    gain.gain.exponentialRampToValueAtTime(.001, now + .78);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start(now);
    oscillator.stop(now + .8);
  } catch {
    soundEnabled = false;
    updateSoundButton();
  }
}
function updateSoundButton() {
  element('sound').textContent = `Sound ${soundEnabled ? 'on' : 'off'}`;
  element('sound').setAttribute('aria-pressed', String(soundEnabled));
}
element('sound').disabled = !window.AudioContext;
element('sound').addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  updateSoundButton();
  playTone(0);
});

function showMemory(group, title, text) {
  element('memory-origin').textContent = groups[group].label;
  element('memory-title').textContent = title;
  element('memory-text').textContent = text;
}
function selectMemory(memory) {
  activeMemory = memory;
  selectedAt = performance.now();
  memoryButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(memories[i] === memory)));
}
function reveal(memory) {
  selectMemory(memory);
  discovered.add(memory);
  showMemory(memory.group, memory.title, memory.text);
  element('count').textContent = `${discovered.size} / ${memories.length} memories opened`;
  playTone(memories.indexOf(memory));
}
function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(personal));
    return true;
  } catch {
    return false;
  }
}
function renderArchiveActions() {
  element('clear').disabled = personal.length === 0;
  element('export').disabled = personal.length === 0;
}
element('memory-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = element('memory-input');
  const memory = input.value.trim();
  if (!memory) return;
  if (personal.length >= maxPersonal) {
    element('notice').textContent = 'Your archive is full. Export or clear it to add more.';
    return;
  }
  personal.push(memory);
  const saved = persist();
  input.value = '';
  element('notice').textContent = saved ? 'Your star is now in the map.' : 'Your star is visible for this visit.';
  renderArchiveActions();
  playTone(5);
});
element('clear').addEventListener('click', () => {
  personal = [];
  const saved = persist();
  if (activeMemory === null) {
    element('memory-origin').textContent = 'Memory archive';
    element('memory-title').textContent = 'Every light carries something.';
    element('memory-text').textContent = 'Choose a star in the map or a memory below.';
  }
  element('notice').textContent = saved ? 'Your personal stars have been cleared.' : 'Your stars are hidden for this visit.';
  renderArchiveActions();
});
element('export').addEventListener('click', () => {
  const archive = { title: 'Between Here and Home', sent: 2026, destination: 3026, memories: personal };
  const blob = new Blob([JSON.stringify(archive, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'time-capsule-3026.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
renderArchiveActions();

if (typeof p5 === 'undefined') {
  element('load-error').hidden = false;
} else {
  new p5((p) => {
    let visibleStars = [];
    let dust = [];
    let pointer = null;
    let canvas;

    function makeStars(time) {
      const originals = memories.map((memory, index) => {
        const angle = time / 2800 + index * 1.9;
        const drift = reducedMotion ? 0 : Math.min(10, p.width * .014);
        return {
          memory,
          group: memory.group,
          x: p.width * memory.x + Math.cos(angle) * drift,
          y: p.height * memory.y + Math.sin(angle) * drift
        };
      });
      const visitorStars = personal.map((text, index) => {
        const angle = index * 2.4;
        const spread = Math.sqrt(index) / Math.sqrt(maxPersonal);
        return {
          text,
          group: 'personal',
          x: p.width * (.5 + Math.cos(angle) * spread * .112),
          y: p.height * (.52 + Math.sin(angle) * spread * .29)
        };
      });
      return originals.concat(visitorStars);
    }
    function pointerPosition(event) {
      const bounds = canvas.getBoundingClientRect();
      return {
        x: (event.clientX - bounds.left) * p.width / bounds.width,
        y: (event.clientY - bounds.top) * p.height / bounds.height
      };
    }
    function closestStar(position, limit) {
      let closest = null;
      let distance = limit;
      for (const star of visibleStars) {
        const nextDistance = p.dist(position.x, position.y, star.x, star.y);
        if (nextDistance < distance) {
          closest = star;
          distance = nextDistance;
        }
      }
      return closest;
    }
    function drawLight(x, y, radius, color, opacity) {
      const context = p.drawingContext;
      const [red, green, blue] = color;
      const glow = context.createRadialGradient(x, y, 0, x, y, radius);
      glow.addColorStop(0, `rgba(${red}, ${green}, ${blue}, ${opacity})`);
      glow.addColorStop(1, `rgba(${red}, ${green}, ${blue}, 0)`);
      context.fillStyle = glow;
      context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }
    function drawStar(star, hovered, time) {
      const { x, y, group, memory } = star;
      const color = groups[group].color;
      const selected = memory && memory === activeMemory;
      const opened = discovered.has(memory);
      const size = group === 'personal' ? 7 : 9;
      drawLight(x, y, size * 3.2, color, hovered || selected ? .62 : .34);
      p.noStroke();
      p.fill(...color);
      p.circle(x, y, size + (hovered || opened ? 3 : 0));
      p.fill(255, 248, 235);
      p.circle(x, y, 3);
      if (hovered || selected) {
        p.noFill();
        p.stroke(...color, 150);
        p.circle(x, y, 22);
      }
      const fraction = (time - selectedAt) / 560;
      if (selected && !reducedMotion && fraction >= 0 && fraction < 1) {
        p.noFill();
        p.stroke(...color, 110 * (1 - fraction));
        p.circle(x, y, 16 + fraction * 56);
      }
    }
    function openFromMap(event) {
      const star = closestStar(pointerPosition(event), event.pointerType === 'touch' ? 29 : 24);
      if (!star) return;
      if (star.memory) {
        reveal(star.memory);
      } else {
        selectMemory(null);
        showMemory('personal', 'A memory you left', star.text);
        playTone(6);
      }
    }

    p.setup = () => {
      canvas = p.createCanvas(host.clientWidth, host.clientHeight).parent(host).elt;
      canvas.setAttribute('aria-label', 'Animated star map of the memory archive. The memory buttons below provide keyboard access.');
      canvas.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'touch') pointer = pointerPosition(event);
      });
      canvas.addEventListener('pointerleave', () => { pointer = null; });
      canvas.addEventListener('click', openFromMap);
      p.pixelDensity(1);
      p.randomSeed(3026);
      dust = Array.from({ length: 200 }, () => [p.random(), p.random(), p.random(.6, 2), p.random(35, 145)]);
      new ResizeObserver(() => {
        if (p.width !== host.clientWidth || p.height !== host.clientHeight) {
          p.resizeCanvas(host.clientWidth, host.clientHeight);
          pointer = null;
        }
      }).observe(host);
    };
    p.draw = () => {
      const time = performance.now();
      p.background(8, 15, 30);
      drawLight(p.width * .27, p.height * .5, Math.max(p.height, p.width * .65), groups.home.color, .11);
      drawLight(p.width * .76, p.height * .53, Math.max(p.height, p.width * .63), groups.here.color, .10);
      p.noStroke();
      for (const [x, y, size, alpha] of dust) {
        p.fill(190, 207, 230, alpha);
        p.circle(x * p.width, y * p.height, size);
      }
      visibleStars = makeStars(time);
      for (const [from, to] of edges) {
        const first = visibleStars[from];
        const second = visibleStars[to];
        p.stroke(...groups[first.group].color, 55);
        p.line(first.x, first.y, second.x, second.y);
      }
      const hovered = pointer && closestStar(pointer, 24);
      canvas.style.cursor = hovered ? 'pointer' : 'default';
      for (const star of visibleStars) {
        if (pointer) {
          const reach = Math.min(220, p.width * .36);
          const distance = p.dist(star.x, star.y, pointer.x, pointer.y);
          if (distance < reach) {
            p.stroke(...groups[star.group].color, 140 * (1 - distance / reach));
            p.line(pointer.x, pointer.y, star.x, star.y);
          }
        }
        drawStar(star, star === hovered, time);
      }
    };
  });
}
