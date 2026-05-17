import process from 'node:process';
import childProcess from 'node:child_process';
import fs from 'node:fs';

const [pidFile] = process.argv.slice(2);

const child = childProcess.spawn(process.execPath, ['fixture-ignore-sigterm.js'], {
	stdio: 'ignore',
});

fs.writeFileSync(pidFile, JSON.stringify({parentPid: process.pid, childPid: child.pid}));

setInterval(() => {}, 10_000);
