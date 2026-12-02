// Drives a web page or WebView through the Chrome DevTools Protocol. Needs Node 22 or newer.
// Usage: node cdp.mjs [--port 9222] [--url <part of the page URL>] <command> [arguments]
//   list                     show the open pages
//   text [selector]          print the visible text
//   eval <javascript>        print the result
//   click <selector>         click an element
//   click-text <text>        click the smallest element with exactly this text
//   type <text>              type into the focused element
//   key <Enter|Tab|Escape|Backspace|ArrowUp|ArrowDown|ArrowLeft|ArrowRight>
//   screenshot <file.png>
import { writeFileSync } from 'node:fs';

const args = process.argv.slice(2);
const options = { port: '9222', url: '' };
while (args[0] === '--port' || args[0] === '--url') options[args.shift().slice(2)] = args.shift();
const [command, ...rest] = args;
const value = rest.join(' ');
const KEYS = { Enter: 13, Tab: 9, Escape: 27, Backspace: 8, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 };
const NEEDS_VALUE = ['eval', 'click', 'click-text', 'type', 'key', 'screenshot'];

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (!['list', 'text', ...NEEDS_VALUE].includes(command)) fail('Unknown command. See the top of cdp.mjs.');
if (NEEDS_VALUE.includes(command) && !value) fail(`"${command}" needs a value.`);
if (command === 'key' && !KEYS[value]) fail(`Unknown key. Use one of: ${Object.keys(KEYS).join(', ')}`);

const targets = await fetch(`http://127.0.0.1:${options.port}/json/list`)
  .then((response) => response.json())
  .catch(() => fail(`Nothing answers on port ${options.port}.`));
const pages = targets.filter((target) => target.type === 'page' && target.url.includes(options.url));

if (command === 'list') {
  for (const page of pages) console.log(`${page.title}  ${page.url}`);
  process.exit(0);
}
if (pages.length === 0) fail('No matching page.');
if (pages.length > 1) fail(`${pages.length} pages match. Pick one with --url:\n${pages.map((p) => p.url).join('\n')}`);

const socket = new WebSocket(pages[0].webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.onopen = resolve;
  socket.onerror = () => reject(new Error('Could not connect to the page.'));
});

let lastId = 0;
const waiting = new Map();
socket.onmessage = ({ data }) => {
  const message = JSON.parse(data);
  const entry = waiting.get(message.id);
  if (!entry) return;
  waiting.delete(message.id);
  if (message.error) entry.reject(new Error(message.error.message));
  else entry.resolve(message.result);
};

function send(method, params = {}) {
  const id = ++lastId;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`${method} got no answer in 15 seconds.`)), 15000);
    waiting.set(id, {
      resolve: (result) => { clearTimeout(timer); resolve(result); },
      reject: (error) => { clearTimeout(timer); reject(error); },
    });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

async function evaluate(expression) {
  const answer = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (answer.exceptionDetails) {
    throw new Error(answer.exceptionDetails.exception?.description ?? answer.exceptionDetails.text);
  }
  return answer.result.value;
}

// Clicks with real mouse events, at the middle of the element.
async function click(findElement) {
  const point = await evaluate(`(() => {
    const element = ${findElement};
    if (!element) return null;
    element.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
    const box = element.getBoundingClientRect();
    if (!box.width || !box.height) return null;
    const x = box.x + box.width / 2, y = box.y + box.height / 2;
    const top = element.getRootNode().elementFromPoint(x, y);
    return { x, y, covered: !top || !(element.contains(top) || top.contains(element)) };
  })()`);
  if (!point) throw new Error('No visible element found.');
  if (point.covered) throw new Error('Another element covers it.');
  const mouse = { x: point.x, y: point.y, button: 'left', clickCount: 1 };
  await send('Input.dispatchMouseEvent', { ...mouse, type: 'mousePressed' });
  await send('Input.dispatchMouseEvent', { ...mouse, type: 'mouseReleased' });
}

try {
  if (command === 'text') {
    console.log(await evaluate(`(() => {
      const element = document.querySelector(${JSON.stringify(value || 'body')});
      if (!element) throw new Error('No element found.');
      return element.innerText;
    })()`));
  } else if (command === 'eval') {
    const result = await evaluate(value);
    console.log(typeof result === 'string' ? result : JSON.stringify(result, null, 2));
  } else if (command === 'click') {
    await click(`document.querySelector(${JSON.stringify(value)})`);
  } else if (command === 'click-text') {
    await click(`[...document.body.querySelectorAll('*')].filter((e) =>
      e.innerText?.trim() === ${JSON.stringify(value)} && e.getBoundingClientRect().width
    ).sort((a, b) => a.querySelectorAll('*').length - b.querySelectorAll('*').length)[0]`);
  } else if (command === 'type') {
    await send('Input.insertText', { text: value });
  } else if (command === 'key') {
    const key = { key: value, code: value, windowsVirtualKeyCode: KEYS[value] };
    await send('Input.dispatchKeyEvent', { ...key, type: 'keyDown', ...(value === 'Enter' ? { text: '\r' } : {}) });
    await send('Input.dispatchKeyEvent', { ...key, type: 'keyUp' });
  } else if (command === 'screenshot') {
    const { data } = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(value, Buffer.from(data, 'base64'));
  }
  socket.close();
} catch (error) {
  socket.close();
  console.error(error.message);
  process.exitCode = 1;
}
