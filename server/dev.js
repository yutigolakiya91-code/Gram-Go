import { spawn } from 'child_process';

const startProcess = (cmd, args, name) => {
  const child = spawn(cmd, args, {
    stdio: 'inherit',
    shell: true,
    env: process.env,
  });
  child.on('exit', (code) => {
    if (code && code !== 0) {
      console.error(`[${name}] exited with code ${code}`);
    }
  });
  return child;
};

console.log('Starting Gram Go SQLite API Server & Vite Frontend...');
const api = startProcess('node', ['server/index.js'], 'DB-API');
const vite = startProcess('npx', ['vite', '--host', '--port', '5174'], 'VITE');

const shutdown = () => {
  api.kill();
  vite.kill();
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
