(() => {
  const FLAG = 'delay_status_on_last_bar';
  const STORAGE_KEY = 'tvhd-hide-chart-d';
  const MSG_TYPE = 'TVHD_SETTINGS';

  let hideEnabled = readStoredPreference();
  let trapInstalled = false;
  let originalDescriptor = null;
  let pollTimer = null;

  function readStoredPreference() {
    try {
      const value = window.localStorage.getItem(STORAGE_KEY);
      if (value === null) {
        return true;
      }
      return value !== '0';
    } catch {
      return true;
    }
  }

  function forceFlagOff(state) {
    if (!state || typeof state !== 'object') {
      return;
    }
    try {
      Object.defineProperty(state, FLAG, {
        configurable: true,
        enumerable: true,
        get() {
          return 0;
        },
        set() {},
      });
    } catch {
      try {
        state[FLAG] = 0;
      } catch {
        // ignore
      }
    }
  }

  function restoreFlag(state) {
    if (!state || typeof state !== 'object') {
      return;
    }
    try {
      Object.defineProperty(state, FLAG, {
        configurable: true,
        enumerable: true,
        writable: true,
        value: 1,
      });
    } catch {
      try {
        state[FLAG] = 1;
      } catch {
        // ignore
      }
    }
  }

  function trapFeatureToggleState() {
    if (trapInstalled) {
      forceFlagOff(window.featureToggleState);
      return;
    }

    let current = window.featureToggleState;
    forceFlagOff(current);

    try {
      originalDescriptor = Object.getOwnPropertyDescriptor(window, 'featureToggleState') || null;
      Object.defineProperty(window, 'featureToggleState', {
        configurable: true,
        enumerable: true,
        get() {
          return current;
        },
        set(value) {
          current = value;
          if (hideEnabled) {
            forceFlagOff(current);
          }
        },
      });
      trapInstalled = true;
    } catch {
      forceFlagOff(window.featureToggleState);
    }
  }

  function disableViaApi() {
    const api = window.TradingViewApi;
    if (!api || typeof api.setFeatureEnabled !== 'function') {
      return false;
    }
    try {
      api.setFeatureEnabled(FLAG, false);
      return true;
    } catch {
      return false;
    }
  }

  function enableViaApi() {
    const api = window.TradingViewApi;
    if (!api || typeof api.setFeatureEnabled !== 'function') {
      return false;
    }
    try {
      api.setFeatureEnabled(FLAG, true);
      return true;
    } catch {
      return false;
    }
  }

  function startHidePolling() {
    stopHidePolling();
    let tries = 0;
    pollTimer = setInterval(() => {
      tries += 1;
      forceFlagOff(window.featureToggleState);
      if (disableViaApi() || tries >= 400) {
        stopHidePolling();
      }
    }, 50);
  }

  function stopHidePolling() {
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
  }

  function applyHide() {
    hideEnabled = true;
    trapFeatureToggleState();
    forceFlagOff(window.featureToggleState);
    disableViaApi();
    startHidePolling();
  }

  function applyShow() {
    hideEnabled = false;
    stopHidePolling();
    restoreFlag(window.featureToggleState);
    enableViaApi();
  }

  function applyPreference(enabled) {
    if (enabled) {
      applyHide();
    } else {
      applyShow();
    }
  }

  window.addEventListener('message', (event) => {
    if (event.source !== window || !event.data || event.data.type !== MSG_TYPE) {
      return;
    }
    applyPreference(!!event.data.enabled);
  });

  applyPreference(hideEnabled);
})();
