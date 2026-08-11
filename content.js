const STORAGE_KEY = 'hideChartD';
const PAGE_KEY = 'tvhd-hide-chart-d';
const MSG_TYPE = 'TVHD_SETTINGS';

function writePagePreference(enabled) {
  try {
    localStorage.setItem(PAGE_KEY, enabled ? '1' : '0');
  } catch {
    // ignore
  }
  window.postMessage({ type: MSG_TYPE, enabled: !!enabled }, '*');
}

function syncFromStorage() {
  chrome.storage.local.get({ [STORAGE_KEY]: true }, (result) => {
    const enabled = result[STORAGE_KEY] !== false;
    let previous = null;
    try {
      previous = localStorage.getItem(PAGE_KEY);
    } catch {
      previous = null;
    }
    writePagePreference(enabled);
    // Page-hook defaults to hide when unset; reload once if storage says show.
    if (!enabled && previous !== '0') {
      location.reload();
    }
  });
}

syncFromStorage();

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local' || !changes[STORAGE_KEY]) {
    return;
  }
  const enabled = changes[STORAGE_KEY].newValue !== false;
  writePagePreference(enabled);
  location.reload();
});
