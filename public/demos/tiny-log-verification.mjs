// Node 22+. Run against a local checkout of Tiny Log MCP:
// node tiny-log-verification.mjs /path/to/tiny-log-mcp/bin/tiny-log-mcp.js
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { once } from 'node:events';
import { resolve } from 'node:path';

if (!process.argv[2]) throw Error('Supply the path to tiny-log-mcp.js');
const child = spawn(process.execPath, [resolve(process.argv[2])], {
  env: {
    PATH: process.env.PATH,
    TINY_LOG_HOST: '127.0.0.1',
    TINY_LOG_PORT: '0',
  },
  stdio: ['pipe', 'pipe', 'inherit'],
});
const pending = new Map();
let id = 0;
const lines = createInterface({ input: child.stdout });
lines.on('line', (line) => {
  const message = JSON.parse(line);
  pending.get(message.id)?.(message);
});
const closed = once(child, 'exit');

function request(method, params) {
  const key = ++id;
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      pending.delete(key);
      reject(Error(`Timed out: ${method}`));
    }, 5000);
    pending.set(key, (response) => {
      clearTimeout(timeout);
      pending.delete(key);
      if (response.error) reject(Error(JSON.stringify(response.error)));
      else resolve(response.result);
    });
    child.stdin.write(
      `${JSON.stringify({ jsonrpc: '2.0', id: key, method, params })}\n`,
    );
  });
}
async function tool(name, args = {}) {
  const result = await request('tools/call', { name, arguments: args });
  assert.ok(!result.isError, JSON.stringify(result));
  return result.content[0].text;
}

try {
  await request('initialize', {
    protocolVersion: '2025-06-18',
    capabilities: {},
    clientInfo: { name: 'tiny-log-verification', version: '1.0.0' },
  });
  child.stdin.write(
    `${JSON.stringify({
      jsonrpc: '2.0',
      method: 'notifications/initialized',
    })}\n`,
  );
  const url = (await tool('listen')).match(
    /listening at (http:\/\/127\.0\.0\.1:\d+)/,
  )[1];
  const ingest = async (entries) => {
    const response = await fetch(`${url}/ingest`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ source: 'synthetic-api', entries }),
    });
    assert.ok(response.ok);
  };
  const req = { totalCents: 2500 };
  let failure;
  try {
    req.total.toFixed(2);
  } catch (error) {
    failure = error.message;
  }
  assert.match(failure, /toFixed/);
  await ingest([
    { level: 'info', message: 'health check passed' },
    {
      level: 'error',
      message: `checkout-demo: ${failure}`,
      meta: { requestId: 'demo-1' },
    },
  ]);
  const before = await tool('read_logs', {
    level_min: 'error',
    include: 'checkout-demo',
  });
  assert.match(before, /^1 entry/);
  assert.match(before, /toFixed/);
  assert.doesNotMatch(before, /health check/);
  const cursor = Number(before.match(/cursor (\d+)/)[1]);
  const total = (req.totalCents / 100).toFixed(2);
  assert.equal(total, '25.00');
  const waiting = tool('await_logs', {
    after: cursor,
    include: 'checkout-demo',
    until: 'result=ok',
    timeout_ms: 3000,
  });
  await ingest([
    {
      level: 'info',
      message: `checkout-demo: result=ok total=${total}`,
      meta: { requestId: 'demo-1' },
    },
  ]);
  const after = await waiting;
  assert.match(after, /1 entry through the until match/);
  assert.match(after, /result=ok total=25.00/);
  const newerErrors = await tool('read_logs', {
    after: cursor,
    level_min: 'error',
    include: 'checkout-demo',
  });
  // Older releases say "No matching logs"; 0.11.0 says "None of N ... match".
  assert.match(newerErrors, /^(No matching logs|None of \d+ .*match)/);
  console.log(before, '\n\n' + after, '\n\n' + newerErrors);
  console.log(
    'PASS: failure isolated; correct amount; new terminal success; no matching new errors.',
  );
} finally {
  child.stdin.end();
  // The dedicated session must not leave a listener running.
  const deadline = setTimeout(() => child.kill(), 2000);
  await closed;
  clearTimeout(deadline);
  lines.close();
}
