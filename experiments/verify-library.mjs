import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../prompt-library.html', import.meta.url), 'utf8');

// 提取所有 <script> 块（注释中的 <script> 已转义为 &lt;script&gt;，无伪匹配）
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)];
if (scripts.length !== 3) {
  console.log(`FAIL expected 3 script blocks, got ${scripts.length}`);
  process.exit(1);
}
console.log(`detected ${scripts.length} script blocks`);

const { execSync } = await import('node:child_process');
const { writeFileSync, unlinkSync } = await import('node:fs');

for (let i = 0; i < scripts.length; i++) {
  const openTag = scripts[i][0].slice(0, scripts[i][0].indexOf('>') + 1);
  const content = scripts[i][1];
  const isModule = openTag.includes('type="module"');
  const isImportMap = openTag.includes('type="importmap"');
  try {
    if (isImportMap) {
      JSON.parse(content);
      console.log(`PASS importmap #${i + 1} (valid JSON)`);
    } else if (isModule) {
      const tmpPath = new URL('../.issues/tmp-mod-check.mjs', import.meta.url).pathname
        .replace(/^\/([A-Za-z]:)/, '$1'); // URL.pathname 的 /E:/... → E:/...
      writeFileSync(tmpPath, content);
      try {
        execSync(`node --check "${tmpPath}"`, { encoding: 'utf8', stdio: 'pipe' });
        console.log(`PASS module script #${i + 1} (${content.length} chars)`);
      } catch (e) {
        console.log(`FAIL module #${i + 1}:`, String(e.message || e).slice(0, 400));
        process.exit(1);
      } finally {
        try { unlinkSync(tmpPath); } catch {}
      }
    } else {
      new Function(content);
      console.log(`PASS classic script #${i + 1} (${content.length} chars)`);
    }
  } catch (e) {
    console.log(`FAIL script #${i + 1} (${openTag}):`, e.message);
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

// 检查 threejs 演示区（嵌入 prompt-library.html）
if (!html.includes('id="threejs-demo"')) { console.log('FAIL threejs-demo missing'); process.exit(1); }
if (!html.includes('id="tjFab"')) { console.log('FAIL tjFab missing'); process.exit(1); }
if (!html.includes('crossFadeTo')) { console.log('FAIL crossFadeTo missing'); process.exit(1); }
if (!html.includes('makeClipAdditive')) { console.log('FAIL makeClipAdditive missing'); process.exit(1); }
if (!html.includes('importmap')) { console.log('FAIL importmap missing'); process.exit(1); }
console.log('PASS threejs demo section + fab + importmap present');

console.log('ALL PASS');
