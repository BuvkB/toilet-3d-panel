# 智能马桶 3D 控制界面（`custom:toilet-card` · v3.0.3）

> 仓库性质：**私有**。当前线上版本：`v3.0.3`（`223,083` 字节，与 HA 正在运行的前端产物 **SHA-256 完全一致**）。

这是运行在 Home Assistant **左侧边导航栏「智能马桶」**（直达地址 `http://<HA地址>:8123/smart-toilet`）的专属 **3D 视觉控制界面**。

**重要区分**：本界面是独立的前端卡片项目，**不属于** HA 自定义集成（`jzz_toilet`）的实体定义代码。

## 三件套架构与仓库划分

| 项目 | 独立仓库 | 定位 |
|---|---|---|
| 网关 APK | [`BuvkB/toilet-gateway`](https://github.com/BuvkB/toilet-gateway) | Android 机顶盒 BLE→HTTP 网关（`:8765`） |
| HA 原生集成 | [`BuvkB/jzz-toilet-integration`](https://github.com/BuvkB/jzz-toilet-integration) | Python 后端 `custom_components/jzz_toilet`，提供 47 个实体与 `set_dp` 服务 |
| **3D 控制界面（本仓库）** | [`BuvkB/toilet-3d-panel`](https://github.com/BuvkB/toilet-3d-panel) | **HA 侧边导航栏「智能马桶」面板的 3D 交互前端卡片** |

## 界面预览

| 深色 · 桌面 | 浅色 · 桌面 |
|---|---|
| ![深色桌面](docs/previews/preview-home-desktop-dark.png) | ![浅色桌面](docs/previews/preview-home-desktop-light.png) |

| 深色 · 手机 | 浅色 · 手机 |
|---|---|
| ![深色手机](docs/previews/preview-home-mobile-dark.png) | ![浅色手机](docs/previews/preview-home-mobile-light.png) |

线上实测截图：

界面与实机截图可通过 HA 集成页面查看。以下为纯模拟数据渲染预览（不含任何真实设备或个人信息）：

## 视觉与交互特性

- **5 种状态 3D 产品级渲染图**（透明 WebP，像素级对齐，交叉淡入淡出弹簧过渡）：
  - `closed.webp`：关盖
  - `lid.webp`：仅开盖
  - `open.webp`：开盖开圈
  - `washing.webp`：清洗水流
  - `foam.webp`：泡沫盾
  - 随马桶真实 DP 状态自动切换；氛围灯颜色驱动底座与地面呼吸光晕。
- **克制留白与单一强调色设计**：中性石墨/暖石纸色背景、0.5px 极淡分隔线、MDI 纯矢量线性图标（零 emoji）。
- **成熟开源组件库（非手堆 div）**：
  - `motion`：弹簧物理动画（按元素重量差异化参数，开关旋钮与轨道直接由 spring 驱动）
  - `embla-carousel`：横向轮播/分区切换
  - `number-flow`：座圈温度数字滚动过渡
  - `@floating-ui/dom`：浮层定位与自动翻转
  - `vanilla-sonner`：轻提示 Toast（挂载 Shadow DOM，适配深浅色）
  - `@mdi/js`：按需 tree-shaken SVG 图标
- **层级结构**：顶栏（黑鲸 Ultra + 网关状态点 + 氛围灯/更多）→ 唯一主视觉与主状态（空闲 + 座温）→ 第一排 5 个主控按钮（泡沫盾 · 大冲 · 小冲 · 臀洗 · 停止）→ 四段标签页（日常 / 清洗 / 烘干 / 设置）行式列表 → 滤芯寿命与网关状态。
- **主题与尺寸自适应**：自动跟随 HA 深浅色主题（可通过 `dark_mode: true/false` 强制指定），适配桌面宽屏与手机窄屏。

## 项目结构

```
├── src/
│   ├── card.js          # 卡片核心源码（自定义元素 <toilet-card>，映射 47 个实体）
│   ├── tokens.css       # 设计变量与样式（含 :host(.dark) 深色主题）
│   └── icons.js         # MDI SVG path 内联工具
├── build.cjs            # esbuild 打包脚本（IIFE、es2020、minify）
├── package.json         # 锁定构建通过的依赖版本
├── pnpm-lock.yaml       # 精确锁文件（按此构建可复现线上 SHA-256）
├── toilet-card.js       # 打包产物（223,083 字节，当前线上版本）
├── assets/img/          # 5 张 3D 状态渲染透明图（closed/lid/open/washing/foam.webp）
├── brand/               # 品牌图标
├── examples/            # HA 侧边栏仪表盘配置示例
└── docs/previews/       # 预览与线上实测截图
```

## 重新构建（已验证 100% 可复现线上产物）

```bash
# 推荐 Node 22 + pnpm
pnpm install --frozen-lockfile
pnpm run build

# 校验是否与当前线上 v3.0.3 产物一致：
shasum -a 256 toilet-card.js
# 期望输出：677623433dc02e86f6580791a2a9455728c9d3050cac9984293b63c37e090734
```

## 部署到 Home Assistant 侧边导航栏

### 方式 A：沿用当前线上路径 `/local/jzz_toilet/`（默认 `image_base`，无需改卡片配置）
1. 把打包好的 `toilet-card.js` 上传到 HA 的 `/config/www/jzz_toilet/toilet-card.js`：
   - 容器/SSH 内路径：`/config/www/jzz_toilet/toilet-card.js`（HAOS 下通常是 `/homeassistant/www/jzz_toilet/toilet-card.js`）
   - 同时把 `assets/img/` 下 5 张 `.webp` 放到 `/config/www/jzz_toilet/img/` 下。
2. 注册前端资源（设置 → 仪表盘 → 资源，或 WebSocket `lovelace/resources/create`）：
   ```
   URL: /local/jzz_toilet/toilet-card.js?v=3.0.3
   类型: JavaScript 模块 (module)
   ```
   > 升级 JS 时务必把 `?v=` 后面的版本号加一（如 `?v=3.0.1`），否则浏览器会长期缓存旧模块导致显示异常。若出现旧缓存导致的「配置错误」，在 Mac 上按 `Cmd+Shift+R` 强制刷新即可。
3. 确保 HA 侧边栏「智能马桶」面板（`url_path: smart-toilet`）加载本卡片。**注意视图类型必须用 `type: sections`**（HA 2026.12 下 `type: panel` 包裹自定义卡片会不渲染）。配置见 [`examples/sidebar-dashboard.yaml`](examples/sidebar-dashboard.yaml)。

### 方式 B：完全独立于 `jzz_toilet` 目录部署到 `/local/toilet-3d-panel/`（不依赖集成目录名）
1. 在 HA 的 `www` 目录新建独立文件夹：
   - `/config/www/toilet-3d-panel/toilet-card.js`
   - `/config/www/toilet-3d-panel/img/*.webp`（5 张渲染图）
2. 注册 Lovelace 资源：
   ```
   URL: /local/toilet-3d-panel/toilet-card.js?v=3.0.3
   类型: module
   ```
3. 侧边栏仪表盘卡片中指定 `image_base`：
   ```yaml
   type: custom:toilet-card
   image_base: /local/toilet-3d-panel
   ```

### 卡片配置参数

| 参数 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `image_base` | string | `/local/jzz_toilet` | 5 张 3D 渲染图所在的 Web 根路径（卡片自动拼接 `/img/<状态>.webp`） |
| `dark_mode` | boolean | 自动跟随 HA 主题 | 强制指定深色（`true`）或浅色（`false`） |

### 创建 HA 侧边栏入口
侧边栏入口「智能马桶」（`mdi:toilet`，`url_path: smart-toilet`，`title: 智能马桶`，`show_in_sidebar: true`）是 HA 的独立 Lovelace 仪表盘（Storage 模式，保存在 `.storage/lovelace_dashboards` 与 `.storage/lovelace.smart_toilet`），不是在集成里定义的。
若需重建该侧边栏入口，可在 **设置 → 仪表盘 → 添加仪表盘 → 从空白开始**，设置标题「智能马桶」、图标 `mdi:toilet`、地址 `smart-toilet` 并勾选「在侧边栏中显示」，然后把视图改为 `sections` 并放入 `custom:toilet-card`。

## 与集成的依赖关系

本卡片仅通过 `this.hass` 读取和控制以下实体前缀的实体状态：`switch.ma_tong_*`、`button.ma_tong_*`、`select.ma_tong_*`、`sensor.ma_tong_*`、`binary_sensor.ma_tong_*`。因此只要 `jzz_toilet` 集成（或映射为同名实体 ID 的其他接入）提供这些实体，卡片即可独立工作。


## v3.0.3

- 第一排主控改为 5 个按钮：泡沫盾 · 大冲 · 小冲 · 臀洗 · 停止（泡沫盾为点按一次发泡的一次性动作，不是开关）
- 五张状态图统一 1020×920 画布，开盖完整不裁切（lid/open 图重新生成为带顶部留白版本）
- 预览截图全部更新为 v3.0.3 最新界面
