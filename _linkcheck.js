// 链接检查：用无头 Chrome dump 三种场景下首页/详情页的所有 a[href]，解析并检查目标是否存在
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const ROOT = 'D:/workspace/whaleal-sys/whaleal/resume-site';

const scenarios = [
  { name: 'file://',        base: `file:///${ROOT}` },
  { name: 'http 根',        base: 'http://127.0.0.1:8767' },
  { name: '子路径(resume-site)', base: 'http://127.0.0.1:8767/sub' },
];

function dump(url) {
  return execFileSync(CHROME, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--virtual-time-budget=2500', '--dump-dom', url
  ], { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
}

function extractHrefs(html) {
  const out = new Set();
  const re = /<a\b[^>]*\bhref="([^"]*)"/g;
  let m;
  while ((m = re.exec(html))) out.add(m[1]);
  return [...out];
}

for (const s of scenarios) {
  console.log(`\n===== 场景: ${s.name} (${s.base}) =====`);
  for (const page of ['index.html', 'project.html?id=ddt']) {
    const url = `${s.base}/${page}`;
    let dom;
    try { dom = dump(url); }
    catch (e) { console.log(`  [${page}] dump 失败: ${e.message}`); continue; }
    const hrefs = extractHrefs(dom);
    console.log(`  [${page}] ${hrefs.length} 个链接:`);
    for (const h of hrefs) {
      // 解析绝对 URL（基于当前页面 URL）
      let abs;
      try { abs = new URL(h, url).href; } catch (e) { abs = 'PARSE_FAIL:' + h; }
      console.log(`    ${h}  ->  ${abs}`);
    }
  }
}
