import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('./ui-animation-demo.html', import.meta.url), 'utf8');

// 提取 <script> 内容做语法检查
const m = html.match(/<script>([\s\S]*?)<\/script>/);
if (!m) { console.log('FAIL no <script> found'); process.exit(1); }
try {
  new Function(m[1]);
  console.log('PASS js syntax');
} catch (e) {
  console.log('FAIL js syntax:', e.message);
  process.exit(1);
}

const checks = {
  doctype: html.startsWith('<!DOCTYPE'),
  html_close: html.trim().endsWith('</html>'),
  modal_overlay: html.includes('id="modalOverlay"'),
  drawer: html.includes('id="drawer"'),
  tabs: html.includes('id="tabs"'),
  toast_wrap: html.includes('id="toastWrap"'),
  prefers_reduced_motion: html.includes('prefers-reduced-motion'),
  no_transition_all: !html.match(/transition\s*:\s*all\s*;/),
  will_change_used: html.includes('will-change'),
  starting_style: html.includes('@starting-style'),
};
let allPass = true;
for (const [k, v] of Object.entries(checks)) {
  console.log((v ? 'PASS' : 'FAIL') + ' ' + k);
  if (!v) allPass = false;
}
process.exit(allPass ? 0 : 1);
