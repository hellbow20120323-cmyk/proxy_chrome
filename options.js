const DEFAULT_CONFIG = {
  protocol: "SOCKS5",
  host: "127.0.0.1",
  port: 1080,
  bypassList: ["127.0.0.1", "localhost"]
};

function toTextarea(list) {
  return (list || []).join("\n");
}

function fromTextarea(text) {
  return text
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

function $(id) {
  return document.getElementById(id);
}

function showStatus(message, type = "normal") {
  const status = $("status");
  status.textContent = message;
  if (type === "success") {
    status.style.color = "#059669";
  } else if (type === "error") {
    status.style.color = "#dc2626";
  } else if (type === "warning") {
    status.style.color = "#f97316";
  } else {
    status.style.color = "#6b7280";
  }
}

function loadConfig() {
  chrome.storage.sync.get(DEFAULT_CONFIG, (config) => {
    $("protocol").value = config.protocol;
    $("host").value = config.host;
    $("port").value = config.port;
    $("bypassList").value = toTextarea(config.bypassList);
    showStatus("已加载当前配置");
  });
}

function saveConfig() {
  const protocol = $("protocol").value;
  const host = $("host").value.trim() || DEFAULT_CONFIG.host;
  const port = Number($("port").value) || DEFAULT_CONFIG.port;
  const bypassList = fromTextarea($("bypassList").value);

  const data = { protocol, host, port, bypassList };

  chrome.storage.sync.set(data, () => {
    if (chrome.runtime.lastError) {
      showStatus("保存失败：" + chrome.runtime.lastError.message, "error");
    } else {
      showStatus("已保存并应用", "success");
    }
  });
}

function resetConfig() {
  chrome.storage.sync.set(DEFAULT_CONFIG, () => {
    loadConfig();
    showStatus("已恢复默认配置", "warning");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadConfig();
  $("save").addEventListener("click", saveConfig);
  $("reset").addEventListener("click", resetConfig);
});

