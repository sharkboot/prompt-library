# UI 审查报告 — prompt-library.html

审查方法：impeccable (v4.12.0) critique 规则 + mblode/ui-design audit 模式（Quality Bar + 交互规则）。
审查对象：`prompt-library.html`（1676 行，单文件提示词库 Web 应用，深色主题）。

## 发现（按严重度）

### Critical（上线前必须修复）

**C1 · 键盘可达性 — 卡片不可聚焦**（`prompt-library.html:248-252`，CSS `.card-header`）
卡片是主要交互入口（点击展开），但 `.card-header` 没有 `tabindex="0"`，`<button>`/`<a>` 语义也未用。键盘用户无法到达任何卡片。
- 规则依据：mblode ui-design `interaction-keyboard-operable`
- 修复：`.card-header` 加 `tabindex="0"` + `:focus-visible` 样式，或改为 `<button class="card-header">`

**C2 · 焦点可见性**（`prompt-library.html:87`）
搜索框 `outline: none` 后仅靠 `border-color` 变化表示焦点（`prompt-library.html:91-93`），焦点指示弱且颜色对比不足。侧边栏项、复制按钮均无 `:focus-visible` 样式。
- 规则依据：`interaction-focus-visible`
- 修复：加 `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }` 到所有可交互元素

### High（显著影响体验）

**H1 · 触摸目标过小**（`prompt-library.html:157-168`，`.sidebar-item`）
侧边栏项 padding 7px + 内容高约 20px，总高约 34px < 44px 最小触摸目标（WCAG 2.5.8）。移动端（≤768px）侧边栏为固定抽屉，触摸场景更严格。
- 修复：移动端将 `.sidebar-item` padding 提到 `12px`（总高 ~44px）

**H2 · 动画缺少 prefers-reduced-motion 降级**（`prompt-library.html:88,165,236,410`）
4 处 transition 无 `@media (prefers-reduced-motion: reduce)` 降级。
- 修复：
  ```css
  @media (prefers-reduced-motion: reduce) {
    * { transition-duration: 0.01ms !important; }
  }
  ```

**H3 · 展开/收起无过渡**（`prompt-library.html:346-354`）
`.card-body` 用 `display: none/block` 切换，展开瞬间跳变，无高度过渡。这是本页面唯一的"状态切换"交互，缺少过渡违反 mblode ui-animation 规则（状态切换应有 enter 动画）。
- 修复：用 CSS grid `grid-template-rows: 0fr → 1fr` 过渡，或 JS 测量高度后 `max-height` 过渡（250ms ease-enter）

**H4 · 侧边栏移动端无进入动画**（`prompt-library.html:499-507`）
`.sidebar.open` 直接 `display: block`，从抽屉进入时闪现。
- 修复：改为 `transform: translateX(-100%) → 0` + 280ms drawer 曲线

### Medium

**M1 · 卡片 hover 用 box-shadow 过渡**（`prompt-library.html:236`）
`box-shadow` 动画触发 paint（非 GPU 合成层）。mblode 规则：优先 transform/opacity。
- 修复：hover 用 `transform: translateY(-2px)` + 预渲染的 `box-shadow`（`::after` 伪元素叠 opacity）

**M2 · copy-btn 仅 hover 出现**（`prompt-library.html:409-416`）
`opacity: 0` 靠 `.code-block:hover` 显示，触屏设备无 hover 态，复制按钮不可达。
- 修复：触屏（`pointer: coarse`）下默认 `opacity: 1`，或始终显示

**M3 · 搜索无 debounce 反馈**（JS `doSearch`）
搜索为即时全量过滤，无 loading/empty 状态区分（empty 已有 `.no-results`，OK）。17 条数据量下性能无问题，但作为模式库未来扩展后需虚拟滚动。

**M4 · 无 `:active` 按压态**（`prompt-library.html:157-177`，`.sidebar-item`）
侧边栏项和卡片头部均无 `:active` 缩放/颜色反馈（mblode press 规则：按压需 50-100ms 快速视觉反馈）。

### Low

**L1 · emoji 图标无 aria-hidden**（`prompt-library.html:537`，🔍；各分类 icon）
emoji 作为装饰图标，读屏器会朗读 "放大镜"。加 `aria-hidden="true"`。

**L2 · 单主题（仅深色）**
无 light mode。对深色主题偏好无问题，但 `color-scheme: dark` 未声明，表单控件（`input`）在部分浏览器可能用浅色默认。

## 质量基线对照（mblode ui-design Quality Bar）

| 项 | 状态 |
|---|---|
| 信息密度无卡片堆砌/营销文案 | ✓ 通过 |
| 单一转化路径（本页面为工具，N/A） | ✓ |
| 类型/色彩/圆角/动效表达统一人格 | ✓ 通过（深色 + 青色 accent 一致） |
| 尺寸/间距/圆角可追溯到 token | 部分：有 CSS 变量但无 spacing scale（用 7px/8px/10px/12px/16px/20px/24px/28px/32px，无 4/8 栅格约束） |
| 交互状态 hover/focus/pressed/disabled/loading/empty/error | 缺 pressed、disabled、loading；empty ✓；error N/A |
| 控件尺寸稳定 | ✓ |
| 移动端层级可读 | ✓（≤768px 单列） |

## 结论

- **可上线判定：有条件通过**。功能完整、视觉一致、性能无问题。
- **阻断项：C1（键盘可达性）**。这是 Operate 模式的核心缺陷 — 主要交互路径对键盘用户不可达。
- 建议修复顺序：C1 → C2 → H2 → H3 → 其余。H1/H4/M 项可下一迭代处理。
- Deslop 检查：无 AI slop 痕迹（无渐变泛滥、无 stock 图标、无虚假社会证明、无重复 CTA）。结构克制，符合 craft floor。

## 方法学备注

本次审查在**无浏览器渲染环境**（CDP 未配置）下完成，依据是静态源码分析 + impeccable/mblode 规则条文。按 mblode ui-verification 规则，`detect: rendered` 类发现（如实际触摸目标像素、焦点环可见度）应为 `unknown` 而非 `fail`；上述 H1/M2 需浏览器验证后方可升级为 confirmed。C1/C2 为 `detect: static`，源码可判定，结论可靠。
