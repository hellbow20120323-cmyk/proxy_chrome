const DEFAULT_CONFIG = {
  enabled: false,
  protocol: "SOCKS5", // HTTP | HTTPS | SOCKS4 | SOCKS5
  host: "127.0.0.1",
  port: 1080,
  bypassList: ["127.0.0.1", "localhost"]
};

function normalizeProtocol(proto) {
  const p = (proto || "").toUpperCase();
  if (p === "HTTP" || p === "HTTPS") return "http";
  if (p === "SOCKS4") return "socks4";
  return "socks5";
}

async function loadConfig() {
  return new Promise((resolve) => {
    chrome.storage.sync.get(DEFAULT_CONFIG, (data) => {
      resolve({ ...DEFAULT_CONFIG, ...data });
    });
  });
}

async function applyProxyConfig() {
  const config = await loadConfig();

  if (!config.enabled) {
    chrome.proxy.settings.set(
      {
        value: {
          mode: "direct"
        },
        scope: "regular"
      },
      () => {}
    );
    return;
  }

  const protocol = normalizeProtocol(config.protocol);

  const rules = {
    singleProxy: {
      scheme: protocol,
      host: config.host,
      port: Number(config.port) || 0
    },
    bypassList: config.bypassList || []
  };

  chrome.proxy.settings.set(
    {
      value: {
        mode: "fixed_servers",
        rules
      },
      scope: "regular"
    },
    () => {}
  );
}

chrome.runtime.onInstalled.addListener(() => {
  applyProxyConfig();
});

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === "sync") {
    if (
      changes.enabled ||
      changes.protocol ||
      changes.host ||
      changes.port ||
      changes.bypassList
    ) {
      applyProxyConfig();
    }
  }
});

chrome.runtime.onStartup.addListener(() => {
  applyProxyConfig();
});

