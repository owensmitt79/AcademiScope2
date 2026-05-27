/**
 * Runs Vite dev server and Express API without concurrently (fixes cmd.exe ENOENT).
 */
import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const isWin = process.platform === 'win32';

function run(command, args, label) {
  const child = spawn(command, args, {
    cwd: root,
    stdio: 'inherit',
    shell: isWin,
    env: process.env,
  });

  child.on('error', (err) => {
    console.error(`[${label}] failed to start:`, err.message);
    process.exit(1);
  });

  child.on('exit', (code) => {
    if (code !== null && code !== 0) {
      if (label === 'server') {
        console.warn(
          `[server] API did not start (port 3001 may be in use). Client still runs at http://localhost:5173 — use "npm run dev:client" or stop the other process.`
        );
        return;
      }
      console.error(`[${label}] exited with code ${code}`);
      shutdown(code);
    }
  });

  return child;
}

const vite = run('npx', ['vite'], 'client');
const server = run('node', ['server/index.js'], 'server');

let exiting = false;

function shutdown(code = 0) {
  if (exiting) return;
  exiting = true;
  vite.kill('SIGTERM');
  server.kill('SIGTERM');
  setTimeout(() => process.exit(code), 300);
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

console.log('AcademiScope dev: http://localhost:5173 (client) + http://localhost:3001 (API)');
