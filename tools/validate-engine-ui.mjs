// 校验 Crystal Lab 的引擎部署向导与连接诊断逻辑（不需要浏览器、不访问网络）
// 用法：node tools/validate-engine-ui.mjs
//
// 做两件事：
//   1) 交叉核对 parts/06c_crystal_ui.js 里所有字面量 $('id') 都能在组装后的 index.html 里找到；
//   2) 用桩件执行 parts/06c_crystal_ui.js 中真实的 probeEngine/engineDiagnosis/syncDeploy/connect
//      源码文本，断言「引擎未运行 / 来源被拒 / 端口不对 / file:// / 就绪」五种状态的文案与按钮状态。
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../parts/06c_crystal_ui.js', import.meta.url), 'utf8');
const artifact = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

let passed = 0, failed = 0;
function test(name, ok, detail = '') {
  if (ok) { console.log('✓ ' + name); passed++; }
  else { console.log('✗ ' + name + (detail ? '  → ' + detail : '')); failed++; }
}

const literalIds = new Set([...source.matchAll(/\$\('([a-z0-9-]+)'\)/g)].map(m => m[1]));
const missingIds = [...literalIds].filter(id => !artifact.includes('id="cl-' + id + '"'));
test(`all ${literalIds.size} literal $() ids exist in index.html`, missingIds.length === 0, missingIds.join(','));

const start = source.indexOf('  async function probeEngine');
const end = source.indexOf('  function showResult');
if (start < 0 || end < 0 || end <= start) { console.log('✗ could not locate the engine connection block'); process.exit(1); }
const block = source.slice(start, end);

const buildUi = (deps) => new Function('deps', `
  const { $, state, location, fetch, api, busyControls, lab, status, endpoint } = deps;
  let healthTimer = null;
${block}
  return { connect, engineDiagnosis, syncDeploy, scheduleHealth };
`)(deps);

function makeDeps(options) {
  const nodes = {};
  for (const id of ['engine-label', 'deploy', 'deploy-panel', 'deploy-download', 'deploy-note', 'engine-dot']) {
    nodes[id] = { textContent: '', hidden: id === 'deploy-panel', setAttribute() {} };
  }
  return {
    nodes,
    $: (id) => { if (!(id in nodes)) throw new Error('unknown cl-' + id); return nodes[id]; },
    state: { job: null, health: null, engineReach: null, endpoint: 'http://127.0.0.1:8765' },
    location: options.location,
    fetch: options.probeFetch,
    api: options.api,
    endpoint: () => 'http://127.0.0.1:8765',
    busyControls: () => {},
    lab: { classList: { contains: () => false } },
    status: () => {},
  };
}

const LOCAL = { protocol: 'http:', hostname: '127.0.0.1', port: '8080', origin: 'http://127.0.0.1:8080' };
const REFUSED = async () => { throw new TypeError('Failed to fetch'); };
const OPAQUE = async () => ({ type: 'opaque' });
const OFFLINE_API = async () => { throw new Error('无法连接本地计算引擎；请检查引擎是否启动及地址是否正确。'); };
const HEALTHY_API = async () => ({ status: 'ready', model: { name: 'MACE-MPA-0', device: 'cpu' }, supportedElements: new Array(89) });

async function connectWith(options) {
  const deps = makeDeps(options);
  const ui = buildUi(deps);
  await ui.connect();
  return { deps, ui };
}

const offline = await connectWith({ location: LOCAL, probeFetch: REFUSED, api: OFFLINE_API });
test('engine down: label explains the page cannot start a local process', /未运行：浏览器不能自行启动本机进程/.test(offline.deps.nodes['engine-label'].textContent), offline.deps.nodes['engine-label'].textContent);
test('engine down: button offers the deployment wizard', offline.deps.nodes['deploy'].textContent === '一键部署引擎…');

const refused = await connectWith({ location: LOCAL, probeFetch: OPAQUE, api: OFFLINE_API });
test('origin rejected: label reports the engine refused this page origin', /拒绝了本页地址/.test(refused.deps.nodes['engine-label'].textContent) && refused.deps.state.engineReach === true, refused.deps.nodes['engine-label'].textContent);
test('origin rejected: launch wizard opens automatically', refused.deps.nodes['deploy-panel'].hidden === false);

const wrongPort = await connectWith({ location: { protocol: 'http:', hostname: '127.0.0.1', port: '8081', origin: 'http://127.0.0.1:8081' }, probeFetch: OPAQUE, api: OFFLINE_API });
test('other local port: diagnosis names the port mismatch', /（端口不是 8080）/.test(wrongPort.deps.nodes['engine-label'].textContent));

const filePage = await connectWith({ location: { protocol: 'file:', hostname: '', port: '', origin: 'null' }, probeFetch: REFUSED, api: OFFLINE_API });
test('file:// page: diagnosis explains the origin whitelist', /file:\/\//.test(filePage.deps.nodes['engine-label'].textContent) && /来源白名单/.test(filePage.deps.nodes['engine-label'].textContent));

const ready = await connectWith({ location: LOCAL, probeFetch: OPAQUE, api: HEALTHY_API });
test('engine ready: label shows model identity and element count', ready.deps.nodes['engine-label'].textContent === 'MACE-MPA-0 · cpu · 89 种元素', ready.deps.nodes['engine-label'].textContent);
test('engine ready: button becomes deploy/troubleshoot entry', /部署与排查/.test(ready.deps.nodes['deploy'].textContent));

ready.ui.syncDeploy();
test('wizard note references the launcher script and stop', /tools\/启动晶体实验室.command/.test(ready.deps.nodes['deploy-note'].textContent) && /stop/.test(ready.deps.nodes['deploy-note'].textContent));
test('http page keeps the launcher download link visible', ready.deps.nodes['deploy-download'].hidden === false);
filePage.ui.syncDeploy();
test('file:// page hides the launcher download link', filePage.deps.nodes['deploy-download'].hidden === true);

console.log(`\n${passed}/${passed + failed} engine-UI checks passed`);
if (failed) process.exit(1);
