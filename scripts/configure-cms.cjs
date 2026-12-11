const fs = require('node:fs');
const cp = require('node:child_process');
let remote = process.env.REPOSITORY_URL || '';
if (!remote) { try { remote = cp.execSync('git remote get-url origin', {encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim(); } catch {} }
const match = remote.match(/github\.com[/:]([^/]+)\/([^/]+)\/?$/i);
const path = 'admin/config.yml';
let config = fs.readFileSync(path,'utf8');
if (match) { const repo = `${match[1]}/${match[2].replace(/\.git$/,'')}`; if(!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo)) throw Error('Invalid repo'); config=config.replace(/^  repo:.*$/m, '  repo: '+repo); }
if (config.includes('YOUR-GITHUB/arkon')) throw Error('Set backend.repo in admin/config.yml to your GitHub owner/repository.');
fs.writeFileSync(path, config);
console.log('Decap CMS repository configured.');
