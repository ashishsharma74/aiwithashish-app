// Where the three course buttons go. Replace with each course's own link.
const COURSES = {
  'parent-connect-6-8': 'https://www.aiwithashish.com/s/store',
  'parent-connect-9':   'https://www.aiwithashish.com/s/store',
  'parent-connect-10':  'https://www.aiwithashish.com/s/store'
};
document.querySelectorAll('a[data-link]').forEach(a => {
  if (COURSES[a.dataset.link]) a.href = COURSES[a.dataset.link];
});

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');

const btn = document.getElementById('app-install');
const dlg = document.getElementById('app-help');
const ua = navigator.userAgent;
const isIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isInApp = /FBAN|FBAV|Instagram|WhatsApp|; wv\)/i.test(ua);
const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
let promptEvent = null;

function showHelp() {
  let steps;
  if (isInApp) steps = ['Open the menu of this window.', 'Choose "Open in browser" (Chrome or Safari).', 'Tap Download App again.'];
  else if (isIOS) steps = ['Tap the Share button (the square with an arrow). On some iPhones it is inside the ••• menu.', 'Scroll down and tap "Add to Home Screen".', 'Tap "Add". The app icon appears on your home screen.'];
  else if (/android/i.test(ua)) steps = ['Tap the ⋮ menu at the top of the browser.', 'Tap "Install app" or "Add to Home screen".', 'Tap "Install".'];
  else steps = ['In Chrome or Edge, click the install icon in the address bar, or open the browser menu.', 'Choose "Install".'];
  document.getElementById('app-help-steps').replaceChildren(...steps.map(t => Object.assign(document.createElement('li'), {textContent: t})));
  if (!dlg.open) dlg.showModal();
}

if (!installed) {
  btn.hidden = false;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); promptEvent = e; });
  addEventListener('appinstalled', () => { btn.hidden = true; dlg.close(); });
  btn.addEventListener('click', async () => {
    if (!promptEvent) return showHelp();
    promptEvent.prompt();
    await promptEvent.userChoice;
    promptEvent = null;
  });
  // Visitors arriving from the Download App button on the main site
  if (new URLSearchParams(location.search).has('install') && (isIOS || isInApp)) showHelp();
}
