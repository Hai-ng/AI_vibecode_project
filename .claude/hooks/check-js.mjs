// Sau khi Claude sửa file .js/.mjs: kiểm tra cú pháp. Mã thoát 2 báo lỗi lại cho Claude.
import { spawnSync } from 'node:child_process';

let raw = '';
for await (const chunk of process.stdin) raw += chunk;
const file = JSON.parse(raw).tool_input?.file_path ?? '';
if (/\.m?js$/i.test(file)) {
  const r = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  if (r.status !== 0) {
    console.error(`Lỗi cú pháp JS:\n${r.stderr}`);
    process.exit(2);
  }
}
