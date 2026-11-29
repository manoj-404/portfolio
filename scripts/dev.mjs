import { spawn } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';

async function isUrlAlive(url) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 700);
    await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    return true;
  } catch {
    return false;
  }
}

const [serverRunning, clientRunning] = await Promise.all([
  isUrlAlive('http://localhost:5000/api/health'),
  isUrlAlive('http://localhost:5173/'),
]);

console.log('\nPortfolio Dev Environment:');
console.log('  Frontend: http://localhost:5173/');
console.log('  Backend:  http://localhost:5000/api/health\n');

const children = [];

if (serverRunning) {
  console.log('Backend already running -> http://localhost:5000/api/health');
} else {
  children.push(
    spawn(npmCmd, ['run', 'dev'], {
      cwd: join(rootDir, 'server'),
      stdio: 'inherit',
      shell: process.platform === 'win32',
    }),
  );
}

if (clientRunning) {
  console.log('Frontend already running -> http://localhost:5173/');
} else {
  children.push(
    spawn(npmCmd, ['run', 'dev'], {
      cwd: join(rootDir, 'client'),
      stdio: 'inherit',
      shell: process.platform === 'win32',
    }),
  );
}

if (children.length > 0) {
  const shutdown = () => {
    children.forEach((child) => child.kill());
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}
