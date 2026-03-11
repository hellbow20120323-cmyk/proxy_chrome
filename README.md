## Simple Proxy Switcher（Chrome 扩展）

一个在 macOS（含 Apple Silicon）上使用的轻量代理切换插件，支持 HTTP / HTTPS / SOCKS4 / SOCKS5，类似 SwitchyOmega 的精简版，主要解决「只想让 Chrome 走代理，不改系统全局代理」的需求。

---

### 功能特点

- **多协议支持**：HTTP、HTTPS、SOCKS4、SOCKS5（常见 Clash / ClashX / Surge / V2Ray / ShadowSocks 本地客户端都可以）
- **一键开关**：点击工具栏图标即可启用 / 关闭代理，状态一目了然
- **快速修改**：在弹出的 popup 中直接修改协议、服务器地址和端口，自动保存并立即生效
- **高级配置**：在选项页中配置「不走代理」的域名 / IP 列表，支持通配符 `*.example.com`
- **同步存储**：使用 `chrome.storage.sync` 保存配置，在登录同一账号的 Chrome 之间自动同步

---

### 目录结构

- `manifest.json`：扩展清单（Manifest V3），声明权限、入口文件等
- `background.js`：后台 service worker，负责调用 `chrome.proxy.settings` 应用代理配置
- `popup.html` / `popup.js`：工具栏弹窗，提供启用开关、协议 / host / 端口的快速设置
- `options.html` / `options.js`：高级配置页面，配置默认代理和「不走代理」列表
- `icons/`：图标目录（可自行添加 `icon16.png` / `icon48.png` / `icon128.png`）

---

### 本地安装（开发模式）

1. 打开 Chrome，访问 `chrome://extensions/`
2. 右上角打开 **「开发者模式」**
3. 点击左上角 **「加载已解压的扩展程序」**
4. 选择本项目目录：`chrome 浏览器插件`（或你本地 clone 下来的目录）
5. 加载成功后，在右上角扩展菜单中将 **Simple Proxy Switcher** 固定到工具栏

---

### 使用说明

#### 1. 在弹窗中快速切换

1. 点击工具栏中的扩展图标，打开 popup：
   - **启用代理**：打开 / 关闭代理开关
   - **协议**：选择 `SOCKS5` / `SOCKS4` / `HTTP` / `HTTPS`
   - **服务器**：填写代理服务器地址，例如本机：`127.0.0.1`
   - **端口**：填写代理端口，例如 Clash 默认 `7890`、部分工具为 `1080`
2. 输入框失焦（或修改完成）后会自动保存到 `chrome.storage.sync`
3. 后台脚本监听配置变化，自动调用 `chrome.proxy.settings` 立即生效

#### 2. 高级配置（不走代理的地址）

1. 在 popup 右下角点击 **「高级配置」**，或在扩展详情页中打开「扩展选项」
2. 在选项页中可以设置：
   - **默认协议 / 服务器 / 端口**：和弹窗中一致
   - **不通过代理的地址列表**：
     - 每行一个规则，例如：
       - `127.0.0.1`
       - `localhost`
       - `*.company.internal`
3. 点击右下角 **「保存」**，几秒内新规则会自动应用到代理设置

---

### 示例配置

#### 搭配 Clash / ClashX（本地代理）使用

- 协议：`HTTP` 或 `SOCKS5`（根据 Clash 出口设置）
- 服务器：`127.0.0.1`
- 端口：常见为：
  - HTTP：`7890`
  - SOCKS5：`7891`（视你的 Clash 配置而定）

#### 搭配 Surge / Shadowrocket / 远程代理

- 协议：按实际服务选择 `HTTP` 或 `SOCKS5`
- 服务器：填你的代理服务器域名或 IP
- 端口：按服务端配置填写，例如 `443`、`1080` 等

---

### 注意事项

- **仅影响 Chrome**：此扩展通过 `chrome.proxy` 权限修改的是「浏览器自身」的代理设置，不会改动 macOS 系统全局代理。
- **需要保持扩展启用**：如果在扩展管理页关闭 / 移除本扩展，Chrome 会恢复为默认网络设置。
- **调试代理问题**：
  - 先在代理客户端中确认端口和协议是否正确
  - 再在本扩展中填入一致的协议 / 地址 / 端口
  - 如仍无法访问，可尝试关闭本扩展验证是否为代理规则本身的问题

