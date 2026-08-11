const STORAGE_KEY = 'hideChartD';

const toggle = document.getElementById('toggle');
const stateLabel = document.getElementById('stateLabel');

function render(enabled) {
  toggle.checked = enabled;
  stateLabel.textContent = enabled ? 'Hidden' : 'Visible';
}

chrome.storage.local.get({ [STORAGE_KEY]: true }, (result) => {
  render(result[STORAGE_KEY] !== false);
});

toggle.addEventListener('change', () => {
  const enabled = toggle.checked;
  render(enabled);
  chrome.storage.local.set({ [STORAGE_KEY]: enabled });
});
