'use strict';

// Choose your private passphrase here. This front-end-only gate is not secure authentication.
const ACCESS_PASSWORD = 'I LOVE YOU ERICK';
const LOGIN_SESSION_KEY = 'abigael-love-site-unlocked-v2';
const loginGate = document.querySelector('#login-gate');
const siteShell = document.querySelector('#site-shell');
const loginForm = document.querySelector('#login-form');
const loginPassword = document.querySelector('#login-password');
const loginError = document.querySelector('#login-error');

function unlockSite() {
  loginGate.hidden = true;
  siteShell.hidden = false;
}

try {
  if (sessionStorage.getItem(LOGIN_SESSION_KEY) === 'true') unlockSite();
} catch (error) {
  console.error('Could not read the login session from this browser.', error);
}

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (loginPassword.value !== ACCESS_PASSWORD) {
    loginError.hidden = false;
    loginPassword.select();
    return;
  }
  loginError.hidden = true;
  try {
    sessionStorage.setItem(LOGIN_SESSION_KEY, 'true');
  } catch (error) {
    console.error('Could not save the login session in this browser.', error);
  }
  unlockSite();
});

// Edit this note to make the surprise feel like you.
const LOVE_NOTE = 'Abigael, out of all the little things in life, you are my favorite. Thank you for making even the ordinary days feel like something worth remembering. I love you, always. ♡';

// Edit the questions, choices, and correct answer indexes below.
const QUIZ_QUESTIONS = [
  { question: 'What is our perfect kind of day?', answers: ['A slow, cozy day together', 'A spontaneous little adventure', 'A fancy dinner date', 'All of the above'], correct: 3 },
  { question: 'What do I love most about being with you?', answers: ['How easy it is to laugh', 'How you make me feel at home', 'Getting to be completely myself', 'Every single thing'], correct: 3 },
  { question: 'What should we do next?', answers: ['Make a new memory', 'Have a snack date', 'Steal a little more time together', 'Yes'], correct: 0 }
];

// Add, remove, or personalize date ideas here.
const DATE_IDEAS = [
  'Make a blanket fort and have a movie night.',
  'Take a sunset walk and find a new favorite spot.',
  'Make dinner together (dessert first is allowed).',
  'Visit a little cafe and linger over something sweet.',
  'Have a no-phones picnic, indoors or out.',
  'Pick a playlist and go for a little drive.',
  'Try a new recipe and rate it like serious food critics.',
  'Browse a bookstore and choose a book for each other.'
];

// Add more quotes here, or swap these for words that mean something to you both.
const QUOTES = [
  '“Home is wherever your hand finds mine.”',
  '“My favorite place is right beside you.”',
  '“The ordinary feels like magic when I share it with you.”',
  '“If I get to choose, I will keep choosing you.”'
];

// For tracks shared by browsers on this computer, put files in a "music" folder beside index.html and add them here.
// Example: { title: 'Our song', artist: 'Artist', src: 'music/our-song.mp3' }
const MUSIC_TRACKS = [
  // { title: 'Song title', artist: 'Artist name', src: 'music/song.mp3' }
];

const STORAGE_KEYS = {
  notes: 'abigael-love-site-notes-v1',
  memories: 'abigael-love-site-memories-v1',
  photos: 'abigael-love-site-photos-v1'
};

const toast = document.querySelector('#toast');
let toastTimer;
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let quoteIndex = -1;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 3200);
}

function readSaved(key) {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new Error('Saved data is not a list.');
    return parsed;
  } catch (error) {
    console.error(`Could not read saved browser data for ${key}.`, error);
    showToast('Some saved items could not be loaded from this browser.');
    return [];
  }
}

function saveList(key, items) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
    return true;
  } catch (error) {
    console.error(`Could not save browser data for ${key}.`, error);
    showToast('Could not save. This browser may be out of storage space.');
    return false;
  }
}

function formatDate(timestamp) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(timestamp));
}

function renderSavedList(kind) {
  const isNote = kind === 'notes';
  const key = isNote ? STORAGE_KEYS.notes : STORAGE_KEYS.memories;
  const target = document.querySelector(isNote ? '#notes-list' : '#memories-list');
  const items = readSaved(key);
  target.replaceChildren();

  items.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'saved-item';
    const content = document.createElement('span');
    content.append(document.createTextNode(item.text));
    const date = document.createElement('time');
    date.dateTime = new Date(item.createdAt).toISOString();
    date.textContent = formatDate(item.createdAt);
    content.append(date);
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'delete-button';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', `Remove ${isNote ? 'note' : 'memory'}`);
    remove.addEventListener('click', () => {
      const currentItems = readSaved(key);
      if (saveList(key, currentItems.filter((entry) => entry.id !== item.id))) renderSavedList(kind);
    });
    li.append(content, remove);
    target.append(li);
  });
}

function addSavedItem(kind, text) {
  const key = kind === 'notes' ? STORAGE_KEYS.notes : STORAGE_KEYS.memories;
  const items = readSaved(key);
  items.unshift({ id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, text, createdAt: Date.now() });
  if (saveList(key, items)) renderSavedList(kind);
}

document.querySelector('#note-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = document.querySelector('#note-input');
  const text = input.value.trim();
  if (!text) return;
  addSavedItem('notes', text);
  input.value = '';
  showToast('Your little note is saved right here. ♡');
});

document.querySelector('#memory-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = document.querySelector('#memory-input');
  const text = input.value.trim();
  if (!text) return;
  addSavedItem('memories', text);
  input.value = '';
  showToast('Tucked safely into your memory capsule. ♡');
});

const surpriseButton = document.querySelector('#surprise-button');
const loveNote = document.querySelector('#love-note');
surpriseButton.addEventListener('click', () => {
  const isOpen = surpriseButton.getAttribute('aria-expanded') === 'true';
  surpriseButton.setAttribute('aria-expanded', String(!isOpen));
  loveNote.hidden = isOpen;
  loveNote.textContent = LOVE_NOTE;
  surpriseButton.textContent = isOpen ? 'Open your little surprise' : 'Close your little surprise';
});

function renderQuestion() {
  const content = document.querySelector('#quiz-content');
  const progress = document.querySelector('#quiz-progress');
  const next = document.querySelector('#quiz-next');
  const feedback = document.querySelector('#quiz-feedback');
  feedback.textContent = '';
  selectedAnswer = null;

  if (currentQuestion >= QUIZ_QUESTIONS.length) {
    progress.textContent = 'The results are in';
    content.replaceChildren();
    const result = document.createElement('p');
    result.className = 'quiz-question';
    result.textContent = score === QUIZ_QUESTIONS.length
      ? 'Perfect score! You know us (and I adore you). ♡'
      : `You got ${score} out of ${QUIZ_QUESTIONS.length} — and I still choose you every time. ♡`;
    content.append(result);
    next.textContent = 'Play again';
    next.disabled = false;
    return;
  }

  const question = QUIZ_QUESTIONS[currentQuestion];
  progress.textContent = `Question ${currentQuestion + 1} of ${QUIZ_QUESTIONS.length}`;
  content.replaceChildren();
  const heading = document.createElement('h3');
  heading.className = 'quiz-question';
  heading.textContent = question.question;
  const options = document.createElement('div');
  options.className = 'quiz-options';
  options.setAttribute('role', 'group');
  options.setAttribute('aria-label', 'Answer choices');
  question.answers.forEach((answer, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'quiz-option';
    button.textContent = answer;
    button.addEventListener('click', () => {
      selectedAnswer = index;
      options.querySelectorAll('.quiz-option').forEach((option) => {
        option.classList.remove('selected');
        option.setAttribute('aria-pressed', 'false');
      });
      button.classList.add('selected');
      button.setAttribute('aria-pressed', 'true');
      next.disabled = false;
      next.textContent = currentQuestion === QUIZ_QUESTIONS.length - 1 ? 'See our results' : 'Next question';
    });
    button.setAttribute('aria-pressed', 'false');
    options.append(button);
  });
  content.append(heading, options);
  next.disabled = true;
  next.textContent = 'Choose an answer';
}

document.querySelector('#quiz-next').addEventListener('click', (event) => {
  const next = event.currentTarget;
  if (currentQuestion >= QUIZ_QUESTIONS.length) {
    currentQuestion = 0;
    score = 0;
    renderQuestion();
    return;
  }
  if (selectedAnswer === null) return;
  if (selectedAnswer === QUIZ_QUESTIONS[currentQuestion].correct) score += 1;
  currentQuestion += 1;
  renderQuestion();
});

function showQuote() {
  if (QUOTES.length === 0) return;
  let nextIndex = Math.floor(Math.random() * QUOTES.length);
  if (QUOTES.length > 1) {
    while (nextIndex === quoteIndex) nextIndex = Math.floor(Math.random() * QUOTES.length);
  }
  quoteIndex = nextIndex;
  document.querySelector('#quote-text').textContent = QUOTES[quoteIndex];
}
document.querySelector('#quote-next').addEventListener('click', showQuote);

const audioPlayer = document.querySelector('#audio-player');
const playlist = document.querySelector('#playlist');
const trackStatus = document.querySelector('#track-status');
let uploadedTracks = [];
let currentTrackIndex = -1;

function renderPlaylist() {
  const tracks = [...MUSIC_TRACKS, ...uploadedTracks];
  playlist.replaceChildren();
  if (tracks.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'playlist-empty';
    empty.textContent = 'Your playlist is waiting for its first song. ♡';
    playlist.append(empty);
    return;
  }

  tracks.forEach((track, index) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'playlist-track';
    button.setAttribute('aria-current', index === currentTrackIndex ? 'true' : 'false');
    const number = document.createElement('span');
    number.className = 'track-number';
    number.textContent = index === currentTrackIndex ? '♫' : String(index + 1).padStart(2, '0');
    const details = document.createElement('span');
    details.className = 'track-details';
    const title = document.createElement('span');
    title.className = 'track-title';
    title.textContent = track.title;
    const artist = document.createElement('span');
    artist.className = 'track-artist';
    artist.textContent = track.artist || 'Our song';
    details.append(title, artist);
    button.append(number, details);
    button.addEventListener('click', () => playTrack(index));
    item.append(button);
    playlist.append(item);
  });
}

async function playTrack(index) {
  const tracks = [...MUSIC_TRACKS, ...uploadedTracks];
  const track = tracks[index];
  if (!track) return;
  currentTrackIndex = index;
  audioPlayer.src = track.src;
  trackStatus.textContent = `Now playing: ${track.title}${track.artist ? ` — ${track.artist}` : ''}`;
  renderPlaylist();
  try {
    await audioPlayer.play();
  } catch (error) {
    console.error(`Could not play "${track.title}".`, error);
    trackStatus.textContent = `Could not play ${track.title}. Try another audio file.`;
  }
}

document.querySelector('#music-input').addEventListener('change', (event) => {
  const input = event.currentTarget;
  const files = Array.from(input.files || []);
  const audioFiles = files.filter((file) => file.type.startsWith('audio/'));
  if (audioFiles.length !== files.length) showToast('Please choose audio files for the playlist.');
  if (audioFiles.length === 0) {
    input.value = '';
    return;
  }

  const firstNewTrackIndex = MUSIC_TRACKS.length + uploadedTracks.length;
  uploadedTracks.push(...audioFiles.map((file) => ({
    title: file.name.replace(/\.[^.]+$/, ''),
    artist: 'Added from this device',
    src: URL.createObjectURL(file)
  })));
  renderPlaylist();
  input.value = '';
  playTrack(firstNewTrackIndex);
});

audioPlayer.addEventListener('ended', () => {
  const tracks = [...MUSIC_TRACKS, ...uploadedTracks];
  if (currentTrackIndex >= 0 && currentTrackIndex < tracks.length - 1) {
    playTrack(currentTrackIndex + 1);
  }
});
renderPlaylist();

document.querySelector('#spotify-app').addEventListener('click', () => {
  window.open('https://open.spotify.com/', '_blank', 'noopener,noreferrer');
});
document.querySelector('#apple-music-app').addEventListener('click', () => {
  window.open('https://music.apple.com/', '_blank', 'noopener,noreferrer');
});

const dateSelect = document.querySelector('#date-select');
DATE_IDEAS.forEach((idea, index) => {
  const option = document.createElement('option');
  option.value = String(index);
  option.textContent = idea;
  dateSelect.append(option);
});
document.querySelector('#date-show').addEventListener('click', () => {
  document.querySelector('#date-result').textContent = DATE_IDEAS[Number(dateSelect.value)];
});
document.querySelector('#date-surprise').addEventListener('click', () => {
  if (DATE_IDEAS.length === 0) return;
  const randomIndex = Math.floor(Math.random() * DATE_IDEAS.length);
  dateSelect.value = String(randomIndex);
  document.querySelector('#date-result').textContent = `Surprise! ${DATE_IDEAS[randomIndex]}`;
});

// Add your pictures with the upload button; the browser stores them on this device.
function renderPhotos() {
  const grid = document.querySelector('#gallery-grid');
  const photos = readSaved(STORAGE_KEYS.photos);
  grid.replaceChildren();
  if (photos.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'gallery-empty';
    empty.textContent = 'Your favorite snapshots will live here. Add a photo to start our album. ♡';
    grid.append(empty);
    return;
  }
  photos.forEach((photo) => {
    const figure = document.createElement('figure');
    figure.className = 'photo-card';
    const image = document.createElement('img');
    image.src = photo.src;
    image.alt = photo.name ? `A photo: ${photo.name}` : 'A favorite photo';
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'delete-button';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', `Remove photo ${photo.name || ''}`.trim());
    remove.addEventListener('click', () => {
      const remaining = readSaved(STORAGE_KEYS.photos).filter((entry) => entry.id !== photo.id);
      if (saveList(STORAGE_KEYS.photos, remaining)) renderPhotos();
    });
    figure.append(image, remove);
    grid.append(figure);
  });
}

document.querySelector('#photo-input').addEventListener('change', async (event) => {
  const input = event.currentTarget;
  const files = Array.from(input.files || []);
  if (!files.length) return;
  const validFiles = files.filter((file) => file.type.startsWith('image/'));
  if (validFiles.length !== files.length) showToast('Only image files can be added.');
  if (!validFiles.length) {
    input.value = '';
    return;
  }
  const photos = readSaved(STORAGE_KEYS.photos);
  try {
    const encoded = await Promise.all(validFiles.map((file) => new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve({
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        name: file.name,
        src: reader.result
      });
      reader.onerror = () => reject(reader.error || new Error(`Could not read ${file.name}.`));
      reader.readAsDataURL(file);
    })));
    if (saveList(STORAGE_KEYS.photos, [...encoded, ...photos])) {
      renderPhotos();
      showToast(`${encoded.length} photo${encoded.length === 1 ? '' : 's'} added to your album. ♡`);
    }
  } catch (error) {
    console.error('Could not read selected photo files.', error);
    showToast('Could not load one of those photos. Please try another image.');
  }
  input.value = '';
});

const menuToggle = document.querySelector('#menu-toggle');
const siteNav = document.querySelector('#site-nav');
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  siteNav.classList.toggle('open', !isOpen);
});
siteNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuToggle.setAttribute('aria-expanded', 'false');
    siteNav.classList.remove('open');
  }
});

renderSavedList('notes');
renderSavedList('memories');
renderPhotos();
renderQuestion();
showQuote();
