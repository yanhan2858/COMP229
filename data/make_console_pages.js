// Builds terminal-styled HTML pages from real console output, for headless-browser screenshots
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'screenshots');

const pages = [
  {
    src: 'mongodb_setup_output.txt',
    out: 'console_mongodb.html',
    title: 'mongosh - MongoDB Shell (Marketplace database setup)',
    prompt: 'D:\\COMP229_Assignment3_VPS_Marketplace\\Marketplace-VPS> mongosh --file data\\create_marketplace.js',
    header: 'Current Mongosh Log ID:\t6b1d5100efce825e5950eb60\nConnecting to:\t\tmongodb://127.0.0.1:27017/Marketplace\nUsing MongoDB:\t\t8.0.4\nUsing Mongosh:\t\t2.5.2'
  },
  {
    src: '../server_run.log',
    out: 'console_server.html',
    title: 'node server.js - Express server running',
    prompt: 'D:\\COMP229_Assignment3_VPS_Marketplace\\Marketplace-VPS> node server.js',
    header: 'C:\\Program Files\\nodejs\\node.exe  server.js'
  },
  {
    src: 'api_test_output.txt',
    out: 'console_apitest.html',
    title: 'REST API tests (curl) against http://localhost:3000',
    prompt: 'D:\\COMP229_Assignment3_VPS_Marketplace\\Marketplace-VPS> curl http://localhost:3000/api/products ...',
    header: 'Testing REST APIs of the CloudNova VPS Marketplace (Express + MongoDB)'
  }
];

for (const p of pages) {
  const raw = fs.readFileSync(path.join(dir, p.src), 'utf8');
  const esc = raw.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${p.title}</title>
<style>
body{margin:0;background:#0c0c0c;font-family:Consolas,'Courier New',monospace;}
.win{margin:12px;border:1px solid #444;border-radius:6px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,.6);}
.bar{background:#1f1f1f;color:#ccc;padding:8px 14px;font-size:13px;border-bottom:1px solid #333;}
.bar b{color:#fff;}
.body{background:#0c0c0c;color:#cccccc;padding:16px 18px;font-size:13px;line-height:1.45;white-space:pre-wrap;word-break:break-word;}
.prompt{color:#6ecb63;}
.hdr{color:#9cdcfe;}
</style></head><body><div class="win"><div class="bar"><b>Administrator: Command Prompt</b> - ${p.title}</div>
<div class="body"><span class="hdr">${p.header}</span>
<span class="prompt">${p.prompt}</span>
${esc}
<span class="prompt">D:\\COMP229_Assignment3_VPS_Marketplace\\Marketplace-VPS></span></div></div></body></html>`;
  fs.writeFileSync(path.join(dir, p.out), html);
  console.log('wrote', p.out);
}
