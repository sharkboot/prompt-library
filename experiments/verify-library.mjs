import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../prompt-library.html', import.meta.url), 'utf8');

// 提取所有 <script> 块
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
if (scripts.length === 0) { console.log('FAIL no script'); process.exit(1); }

for (let i = 0; i < scripts.length; i++) {
  try {
    new Function(scripts[i][1]);
    console.log(`PASS script #${i + 1} syntax (${scripts[i][1].length} chars)`);
  } catch (e) {
    console.log(`FAIL script #${i + 1}:`, e.message);
    process.exit(1);
  }
}

// 检查新增的 ui 分类条目
const uiCount = (html.match(/cat: "ui"/g) || []).length;
console.log(`ui category entries: ${uiCount}`);
if (uiCount < 5) { console.log('FAIL expected >= 5 ui entries'); process.exit(1); }

// 检查分类已注册
if (!html.includes('id: "ui"')) { console.log('FAIL ui category not registered'); process.exit(1); }
if (!html.match(/ui:\s*\{/)) { console.log('FAIL ui CAT_COLORS missing'); process.exit(1); }
console.log('PASS ui category + colors registered');

console.log('ALL PASS');
