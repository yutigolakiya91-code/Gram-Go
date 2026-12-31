const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe';
const userDataDir = 'C:\\Users\\HP\\.gemini\\antigravity\\scratch\\ghardwar\\tmp_chrome_shot2';

const chrome = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  `--user-data-dir=${userDataDir}`,
  '--remote-debugging-port=9224',
  '--window-size=1280,900',
  'about:blank'
]);

function capture() {
  http.get('http://127.0.0.1:9224/json', (res) => {
    let body = '';
    res.on('data', d => body += d);
    res.on('end', () => {
      try {
        const list = JSON.parse(body);
        const page = list.find(p => p.type === 'page');
        if (!page) {
          setTimeout(capture, 300);
          return;
        }

        const ws = new WebSocket(page.webSocketDebuggerUrl);

        ws.onopen = () => {
          ws.send(JSON.stringify({ id: 1, method: 'Page.enable' }));
          ws.send(JSON.stringify({ id: 2, method: 'Runtime.enable' }));
          ws.send(JSON.stringify({ id: 3, method: 'Page.navigate', params: { url: 'http://localhost:5173/home' } }));
        };

        ws.onmessage = (event) => {
          const msg = JSON.parse(event.data);

          if (msg.method === 'Page.loadEventFired') {
            setTimeout(() => {
              ws.send(JSON.stringify({ id: 10, method: 'Page.captureScreenshot' }));
            }, 1200);
          }

          if (msg.id === 10 && msg.result) {
            const out1 = path.join('C:', 'Users', 'HP', '.gemini', 'antigravity', 'brain', 'aca559ad-55fa-4e99-ab9e-1ef428e442fa', 'gujarat_modal_step1.png');
            fs.writeFileSync(out1, Buffer.from(msg.result.data, 'base64'));
            console.log('Saved Step 1 screenshot');

            // Click Tab 2
            ws.send(JSON.stringify({
              id: 20,
              method: 'Runtime.evaluate',
              params: {
                expression: `
                  const btns = Array.from(document.querySelectorAll('button'));
                  const tab2 = btns.find(b => b.textContent.includes('૨. ઘરનું સરનામું'));
                  if (tab2) tab2.click();
                  true;
                `
              }
            }));

            setTimeout(() => {
              ws.send(JSON.stringify({ id: 30, method: 'Page.captureScreenshot' }));
            }, 800);
          }

          if (msg.id === 30 && msg.result) {
            const out2 = path.join('C:', 'Users', 'HP', '.gemini', 'antigravity', 'brain', 'aca559ad-55fa-4e99-ab9e-1ef428e442fa', 'gujarat_modal_step2.png');
            fs.writeFileSync(out2, Buffer.from(msg.result.data, 'base64'));
            console.log('Saved Step 2 screenshot');
            ws.close();
            chrome.kill();
            process.exit(0);
          }
        };
      } catch (e) {
        setTimeout(capture, 400);
      }
    });
  }).on('error', () => {
    setTimeout(capture, 400);
  });
}

setTimeout(capture, 800);
