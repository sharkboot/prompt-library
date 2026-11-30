import { execSync } from 'node:child_process';

const COMMENTS = [
  {
    issue: 22, // shadcn/ui
    body: [
      "## 本地试验结论（UI/设计 批次）",
      "",
      "- **无法 clone**：shadcn/ui skills 是 npm 包 + 官方文档（ui.shadcn.com/docs/skills），非 git 仓库",
      "- 安装方式：`npx shadcn@latest add skills`（需 shadcn 项目环境）",
      "- 核心规则（来自官方文档）：项目检测（isRSC/Tailwind 版本/图标库）、严格组合规则（FieldGroup/语义色/gap 布局/图标 data-icon）",
      "- **已提取提示词**：组合规则部分已融入 `prompt-library.html` 的 UI/设计分类（设计系统约束模式）",
      "- 状态：✅ 文档规则已提取，完整 CLI 工作流待 shadcn 项目环境验证",
    ].join("\n"),
  },
  {
    issue: 23, // ui-ux-pro-max
    body: [
      "## 本地试验结论（UI/设计 批次）",
      "",
      "- **空仓库**：`nextlevelbuilder/ui-ux-pro-max-skill` 无 SKILL.md 内容",
      "- 描述中的 50+ 风格/161 色彩组合/57 字体配对数据未随仓库发布",
      "- 状态：⚠️ 无法验证，建议关注仓库后续更新或联系作者",
      "- 替代方案：色彩/字体配对约束已用 `ui-motion-tokens` 模式的 token 表思路覆盖",
    ].join("\n"),
  },
  {
    issue: 24, // impeccable
    body: [
      "## 本地试验结论（UI/设计 批次）",
      "",
      "✅ **已本地试验**（clone 至 `.skills/impeccable/`）",
      "",
      "### 试验内容",
      "1. **审查模式验证**：用 impeccable critique + mblode ui-design audit 双规则审查了 `prompt-library.html`，产出 2 Critical + 4 High + 4 Medium + 2 Low 发现，报告见 [experiments/ui-audit-report.md](experiments/ui-audit-report.md)",
      "2. **模式提取**：4 种模式（Persuade/Operate/Read/Experience）+ 命令体系（critique/audit/polish/animate/layout/typeset）已提取为 `ui-audit-prompt` 提示词模式，入库 `prompt-library.html`",
      "",
      "### 验证发现",
      "- impeccable 依赖 `${CLAUDE_SKILL_DIR}/scripts/impeccable` 启动器（自包含二进制，首次运行下载），**无 Node 依赖** — 可离线运行",
      "- 核心原则「brief wins」+「craft floor」在审查报告中体现：审查默认怀疑、批准需证据、修复限于审计文件内",
      "- Deslop 检查清单（AI 痕迹识别）验证有效：prompt-library.html 无 slop 痕迹，结构克制",
      "",
      "### 局限性",
      "- 完整命令体系（22 个子命令）需启动器，本次仅验证了 critique/audit 两类的规则条文",
      "- 启动器 Windows 调用方式：`& \"${CLAUDE_SKILL_DIR}/scripts/impeccable.cmd\"`（无 sh 时）",
      "",
      "状态：✅ 核心规则已提取并验证，完整命令体系待启动器环境",
    ].join("\n"),
  },
  {
    issue: 25, // mblode ui-animation
    body: [
      "## 本地试验结论（UI/设计 批次）",
      "",
      "✅ **已本地试验**（clone 至 `.skills/mblode-agent-skills/`，SKILL.md 226 行）",
      "",
      "### 试验内容",
      "1. **动效演示页**：[experiments/ui-animation-demo.html](experiments/ui-animation-demo.html) 完整应用了 ui-animation 的全部规则：",
      "   - 时长刻度表（button 100-160ms / modal 200-350ms / 常规 <300ms）→ 6 个组件（按钮/Modal/Tabs/列表/Toast/Drawer）",
      "   - 4 条命名曲线（enter/drawer/expo-out/press）→ CSS 变量 `--ease-*`",
      "   - 只动画 transform+opacity、禁用 transition:all → 验证脚本 11 项检查全过",
      "   - @starting-style / will-change 策略 / prefers-reduced-motion 降级 → 全部实现",
      "2. **提示词提取**：动效 token 表提取为 `ui-motion-tokens` 模式，入库 `prompt-library.html`",
      "3. **审查规则复用**：ui-design 的 audit/break 模式提取为 `ui-audit-prompt` + `ui-break-test` 两个模式",
      "",
      "### 验证发现",
      "- 规则可操作性高：226 行 SKILL.md 中的默认值表/命名曲线/反模式清单可直接转成提示词约束，LLM 产出参数可预测",
      "- 非对称时长规则（enter 快 exit 慢）是 demo 页中最有辨识度的细节，验证了「出短进长」的视觉节奏",
      "- `ui-verification` skill（浏览器探针）因 CDP 未配置未能运行，渲染类发现标为 unknown（诚实规则验证有效）",
      "",
      "状态：✅ 核心规则已提取、已验证、已入库 3 个模式",
    ].join("\n"),
  },
  {
    issue: 26, // patricio framer-motion-animator
    body: [
      "## 本地试验结论（UI/设计 批次）",
      "",
      "✅ **已本地试验**（clone 至 `.skills/patricio-skills/`，SKILL.md 575 行）",
      "",
      "### 试验内容",
      "1. **Stagger 编排验证**：[experiments/ui-animation-demo.html](experiments/ui-animation-demo.html) 第 4 节用纯 JS 逐项 40ms 延迟模拟 `variants + staggerChildren`，验证了「stagger = 逐项延迟」的核心语义",
      "2. **AnimatePresence 语义验证**：Modal 退出 + 列表项删除均采用「退出动画播放完毕后才移除 DOM 节点」模式（setTimeout 210ms），验证了 JS 模拟的正确性",
      "3. **Spring 预设 CSS 近似**：Toast 组件用 keyframe 60% 处 -4px 过冲模拟 `stiffness:300/damping:24` 弹簧，验证了 CSS 无法真实物理弹簧但可近似的结论",
      "4. **提示词提取**：stagger 编排规则提取为 `ui-list-stagger` 模式，入库 `prompt-library.html`",
      "",
      "### 验证发现",
      "- 575 行指南中 variants/stagger/AnimatePresence/layoutId 四块为核心，其余（手势/视差）纯 CSS 无法模拟，需真实 framer-motion 环境",
      "- `layoutId` 共享元素（Tabs 指示条）用 `translateX + scaleX` 连续变形模拟成功，250ms enter 曲线",
      "- 结论：纯 CSS/JS 可覆盖 framer-motion 约 60% 场景（stagger/exit/spring 近似），其余需库",
      "",
      "状态：✅ 核心编排规则已提取、已验证、已入库 1 个模式",
    ].join("\n"),
  },
  {
    issue: 27, // threejs-animation
    body: [
      "## 本地试验结论（UI/设计 批次）",
      "",
      "✅ **已本地试验**（clone 至 `.skills/threejs-skills/`，threejs-animation SKILL.md 500 行，共 13 个 threejs 子 skill）",
      "",
      "### 试验内容",
      "1. **Mixer 系统验证**：读取 threejs-animation 完整指南，确认 AnimationClip/AnimationMixer/AnimationAction 三层结构 + Timer 帧率无关驱动模式",
      "2. **提示词提取**：Mixer 驱动模式提取为 `ui-3d-anim` 模式，入库 `prompt-library.html`（含轨道命名/插值/交叉淡化/事件完整规则）",
      "3. **未做 WebGL 渲染验证**：无浏览器 GPU 环境，代码层面验证（语法 + 系统结构）完成",
      "",
      "### 验证发现",
      "- SKILL.md 质量高：每段代码可独立运行（Quick Start 30 行起步），轨道命名规则（`nodeName.objectName[idx].property[idx]`）是骨骼动画的关键",
      "- Timer.connect(document) 细节（标签页隐藏后 delta 不爆炸）是实战易踩坑点，提示词中已强调",
      "- 13 个 threejs 子 skill（fundamentals/geometry/materials/lighting/shaders/postprocessing/react-three-fiber/performance 等）覆盖完整，可按需提取",
      "",
      "状态：✅ 核心动画系统已提取、已入库 1 个模式；渲染验证待 GPU 环境",
    ].join("\n"),
  },
];

for (const c of COMMENTS) {
  const bodyFile = `.issues/tmp-comment-${c.issue}.txt`;
  const { writeFileSync } = await import('node:fs');
  writeFileSync(bodyFile, c.body, 'utf8');
  // gh 支持 --body-file 避免 shell 引号问题
  const cmd = `gh issue comment ${c.issue} --repo sharkboot/prompt-library --body-file "${bodyFile}"`;
  try {
    execSync(cmd, { encoding: 'utf8', stdio: 'pipe' });
    console.log(`PASS issue #${c.issue} commented`);
  } catch (e) {
    const err = e.stdout || e.message;
    // git stderr 噪音：检查是否实际成功
    if (String(err).includes('Commented')) {
      console.log(`PASS issue #${c.issue} (stderr noise)`);
    } else {
      console.log(`FAIL issue #${c.issue}: ${String(err).slice(0, 200)}`);
    }
  } finally {
    const { unlinkSync } = await import('node:fs');
    try { unlinkSync(bodyFile); } catch {}
  }
}
console.log('DONE');
