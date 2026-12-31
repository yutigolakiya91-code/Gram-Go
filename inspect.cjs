const { spawn } = require('child_process');
const http = require('http');

const chromePath = 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe';
const userDataDir = 'C:\\Users\\HP\\.gemini\\antigravity\\scratch\\ghardwar\\tmp_chrome';

const chrome = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  `--user-data-dir=${userDataDir}`,
  '--remote-debugging-port=9222',
  'about:blank'
]);

chrome.stderr.on('data', d => {
  // console.log('chrome stderr:', d.toString());
});

function connect() {
  http.get('http://127.0.0.1:9222/json', (res) => {
    let body = '';
    res.on('data', d => body += d);
    res.on('end', () => {
      try {
        const list = JSON.parse(body);
        const page = list.find(p => p.type === 'page');
        if (!page) {
          setTimeout(connect, 300);
          return;
        }

        const ws = new WebSocket(page.webSocketDebuggerUrl);

        ws.onopen = () => {
          console.log('Connected to Chrome DevTools Protocol');
          ws.send(JSON.stringify({ id: 1, method: 'Runtime.enable' }));
          ws.send(JSON.stringify({ id: 2, method: 'Page.enable' }));
          ws.send(JSON.stringify({ id: 3, method: 'Log.enable' }));
          ws.send(JSON.stringify({ id: 4, method: 'Page.navigate', params: { url: 'http://localhost:5173/home' } }));
        };

        ws.onmessage = (event) => {
          const msg = JSON.parse(event.data);
          if (msg.method === 'Runtime.consoleAPICalled') {
            console.log('[BROWSER CONSOLE]', msg.params.type, msg.params.args.map(a => a.value || a.description || JSON.stringify(a)).join(' '));
          } else if (msg.method === 'Runtime.exceptionThrown') {
            console.error('*** [BROWSER EXCEPTION] ***', msg.params.exceptionDetails.text, msg.params.exceptionDetails.exception?.description || '');
          } else if (msg.method === 'Log.entryAdded') {
            console.log('[LOG ENTRY]', msg.params.entry.level, msg.params.entry.text);
          }
        };

        setTimeout(() => {
          console.log('Inspection complete.');
          ws.close();
          chrome.kill();
          process.exit(0);
        }, 5000);

      } catch (err) {
        setTimeout(connect, 300);
      }
    });
  }).on('error', () => {
    setTimeout(connect, 300);
  });
}

setTimeout(connect, 1000);
