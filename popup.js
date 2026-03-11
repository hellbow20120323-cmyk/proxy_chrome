const DEFAULT_CONFIG = {
  enabled: false,
  protocol: "SOCKS5",
  host: "127.0.0.1",
  port: 1080
};

function getElements() {
  return {
    toggle: document.getElementById("enabledToggle"),
    protocol: document.getElementById("protocol"),
    host: document.getElementById("host"),
    port: document.getElementById("port"),
    status: document.getElementById("status"),
    openOptions: document.getElementById("openOptions")
  };
}

function setToggle(toggleEl, enabled) {
  if (enabled) {
    toggleEl.classList.add("on");
  } else {
    toggleEl.classList.remove("on");
  }
}

function showSaved(statusEl) {
  statusEl.textContent = "已保存";
  statusEl.style.color = "#059669";
  setTimeout(() => {
    statusEl.textContent = "";
    statusEl.style.color = "#6b7280";
  }, 1200);
}

function markDirty(statusEl) {
  statusEl.textContent = "有未保存更改";
  statusEl.style.color = "#f97316";
}

function init() {
  const { toggle, protocol, host, port, status, openOptions } = getElements();

  chrome.storage.sync.get(DEFAULT_CONFIG, (config) => {
    setToggle(toggle, config.enabled);
    protocol.value = config.protocol;
    host.value = config.host;
    port.value = config.port;
    status.textContent = "";
  });

  toggle.addEventListener("click", () => {
    chrome.storage.sync.get(DEFAULT_CONFIG, (config) => {
      const enabled = !config.enabled;
      chrome.storage.sync.set({ enabled }, () => {
        setToggle(toggle, enabled);
        showSaved(status);
      });
    });
  });

  function saveField(key, value) {
    markDirty(status);
    chrome.storage.sync.set({ [key]: value }, () => {
      showSaved(status);
    });
  }

  protocol.addEventListener("change", () => {
    saveField("protocol", protocol.value);
  });

  host.addEventListener("blur", () => {
    const value = host.value.trim() || DEFAULT_CONFIG.host;
    host.value = value;
    saveField("host", value);
  });

  port.addEventListener("blur", () => {
    const value = Number(port.value) || DEFAULT_CONFIG.port;
    port.value = value;
    saveField("port", value);
  });

  openOptions.addEventListener("click", () => {
    chrome.runtime.openOptionsPage();
  });
}

document.addEventListener("DOMContentLoaded", init);

