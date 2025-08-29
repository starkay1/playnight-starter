#!/usr/bin/env node
/**
 * PlayNight ai:gen (DSL 版 + 自动挂载 + PR)
 * 支持：
 *   /gen page path=apps/console/src/pages/checkin.tsx title="Check-in"
 *   /gen api  path=server/src/routes/checkin.ts method=POST name="Checkin"
 *   /gen checkin   // 简写：等价于上面两条
 *   /gen crud model=Task fields="title:string,status:int,reward:int"
 */
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

// ===== 读取 DSL =====
// Support pnpm/npm "--" arg separator by stripping a leading "--"
const rawArgs = process.argv.slice(2);
const argsNoDash = rawArgs[0] === "--" ? rawArgs.slice(1) : rawArgs;
const dsl = (argsNoDash.join(" ") || "").trim();
if (!dsl) {
  console.error('❌ 缺少 DSL。示例：/gen page path=apps/console/src/pages/checkin.tsx title="Check-in"');
  process.exit(1);
}

function genCrud({ model, fields = "" }) {
  if (!model) throw new Error("gen crud 需要 model=...");
  const modelLower = String(model).trim().toLowerCase();
  const modelVar = modelLower.charAt(0).toUpperCase() + modelLower.slice(1);
  const plural = modelLower.endsWith('s') ? modelLower : modelLower + 's';
  // parse fields: a:b,c:d -> [{name,type}]
  const fieldList = String(fields)
    .split(/\s*,\s*/)
    .filter(Boolean)
    .map(pair => {
      const [name, type] = pair.split(":");
      return { name: (name||'').trim(), type: (type||'string').trim() };
    })
    .filter(f => f.name);

  const routePath = `server/src/routes/${plural}.ts`;
  const apiTpl = `import { Router } from 'express';
const router = Router();

type ${modelVar} = { id: number${fieldList.map(f=>`, ${f.name}: ${f.type==='int'?'number':f.type}`).join('')} };
let seq = 1;
const db: ${modelVar}[] = [];

router.get('/', (req, res) => { res.json({ ok:true, items: db }); });
router.post('/', (req, res) => {
  const body = req.body || {};
  const item: ${modelVar} = { id: seq++, ${fieldList.map(f=>`${f.name}: body.${f.name} ?? ${f.type==='int'?'0':'""'}`).join(', ')} } as any;
  db.push(item);
  res.json({ ok:true, item });
});
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = db.find(x=>x.id===id);
  if (!item) return res.status(404).json({ ok:false, error:'Not Found' });
  res.json({ ok:true, item });
});
router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const i = db.findIndex(x=>x.id===id);
  if (i<0) return res.status(404).json({ ok:false, error:'Not Found' });
  db[i] = { ...db[i], ...req.body, id };
  res.json({ ok:true, item: db[i] });
});
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const i = db.findIndex(x=>x.id===id);
  if (i<0) return res.status(404).json({ ok:false, error:'Not Found' });
  const [removed] = db.splice(i,1);
  res.json({ ok:true, item: removed });
});

export default router;
`;
  write(routePath, apiTpl);

  // auto-mount
  const indexFile = "server/src/index.ts";
  let idx = fs.readFileSync(indexFile, "utf8");
  idx = addImport(idx, `import ${plural} from './routes/${plural}';`);
  idx = addUse(idx, `app.use('/v1/${plural}', ${plural});`);
  fs.writeFileSync(indexFile, idx, "utf8");
  console.log("🔗 auto-mounted into server/src/index.ts");

  // basic console page
  const pagePath = `apps/console/src/pages/${plural}.tsx`;
  const pageTpl = `import React, { useEffect, useState } from 'react';

export default function ${plural.charAt(0).toUpperCase()+plural.slice(1)}() {
  const [items, setItems] = useState<any[]>([]);
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState<number>(0);
  const [reward, setReward] = useState<number>(0);

  async function load(){
    const r = await fetch('http://localhost:3001/v1/${plural}/');
    const j = await r.json(); setItems(j.items||[]);
  }
  useEffect(() => { load(); }, []);

  async function create(){
    const body:any = { title, status, reward };
    await fetch('http://localhost:3001/v1/${plural}/', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) });
    setTitle(''); setStatus(0); setReward(0); load();
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">${modelVar} CRUD</h2>
      <div className="flex gap-2 items-center">
        <input placeholder="title" value={title} onChange={e=>setTitle(e.target.value)} className="border px-2 py-1" />
        <input placeholder="status" value={status} onChange={e=>setStatus(Number(e.target.value)||0)} className="border px-2 py-1 w-24" />
        <input placeholder="reward" value={reward} onChange={e=>setReward(Number(e.target.value)||0)} className="border px-2 py-1 w-24" />
        <button onClick={create} className="px-3 py-1 bg-blue-600 text-white rounded">Create</button>
      </div>
      <table className="min-w-full text-sm">
        <thead><tr><th className="text-left">ID</th><th className="text-left">Title</th><th className="text-left">Status</th><th className="text-left">Reward</th></tr></thead>
        <tbody>
          {items.map(it=> (
            <tr key={it.id}><td>{it.id}</td><td>{it.title}</td><td>{it.status}</td><td>{it.reward}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
`;
  write(pagePath, pageTpl);
}

// ===== 工具函数 =====
const ensureDir = (p) => fs.mkdirSync(path.dirname(p), { recursive: true });
const write = (p, c) => { ensureDir(p); fs.writeFileSync(p, c, "utf8"); console.log("📝 generated:", p); };
const sh = (cmd) => execSync(cmd, { stdio: "pipe" }).toString().trim();

const addImport = (code, imp) => {
  if (code.includes(imp)) return code;
  // 插到最后一个 import 后
  const lines = code.split(/\r?\n/);
  let lastImport = -1;
  lines.forEach((l, i) => { if (/^import\s.+from\s+['"].+['"];?$/.test(l)) lastImport = i; });
  if (lastImport >= 0) lines.splice(lastImport + 1, 0, imp);
  else lines.unshift(imp);
  return lines.join("\n");
};
const addUse = (code, useLine) => {
  if (code.includes(useLine)) return code;
  // 插在第一个 app.use 之后，否则插在文件末尾
  const lines = code.split(/\r?\n/);
  let firstUse = lines.findIndex((l) => /app\.use\(/.test(l));
  if (firstUse >= 0) lines.splice(firstUse + 1, 0, useLine);
  else lines.push(useLine);
  return lines.join("\n");
};

// ===== 解析 DSL 行 =====
function parseLine(line) {
  const parts = line.trim().split(/\s+/);
  if (!parts[0]?.startsWith("/")) return null;
  const cmd = parts[0].slice(1);           // gen / task ...
  const type = parts[1] || "";
  const args = {};
  parts.slice(2).forEach((p) => {
    const i = p.indexOf("=");
    if (i > 0) {
      const k = p.slice(0, i);
      let v = p.slice(i + 1);
      v = v.replace(/^"|"$/g, "").replace(/^'|'$/g, "");
      args[k] = v;
    }
  });
  return { cmd, type, args };
}

// ===== 生成器 =====
function genPage({ path: p, title = "Page" }) {
  if (!p) throw new Error("gen page 需要 path=...");
  const name = path.basename(p, path.extname(p)).replace(/[^a-zA-Z0-9_]/g, "_");
  const tpl = `import React from 'react';
export default function ${name}() {
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">${title}</h1>
      <p>Auto-generated by ai:gen.</p>
    </div>
  );
}
`;
  write(p, tpl);
}
function genApi({ path: p, method = "GET", name = "Handler" }) {
  if (!p) throw new Error("gen api 需要 path=...");
  const m = method.toLowerCase();
  const tpl = `import { Router } from 'express';
const router = Router();
router.${m}('/', async (req, res) => {
  res.json({ ok: true, name: '${name}' });
});
export default router;
`;
  write(p, tpl);
  // 自动挂载
  const indexFile = "server/src/index.ts";
  let idx = fs.readFileSync(indexFile, "utf8");
  idx = addImport(idx, `import ${name.toLowerCase()} from './routes/${path.basename(p, path.extname(p))}';`);
  idx = addUse(idx, `app.use('/v1/${name.toLowerCase()}', ${name.toLowerCase()});`);
  fs.writeFileSync(indexFile, idx, "utf8");
  console.log("🔗 auto-mounted into server/src/index.ts");
}

// ===== DSL 转执行 =====
let lines = dsl.split(/\\n|\r?\n/).map(s => s.trim()).filter(Boolean);

// 简写：/gen checkin
if (lines.length === 1 && /^\/gen\s+checkin$/i.test(lines[0])) {
  lines = [
    `/gen page path=apps/console/src/pages/checkin.tsx title="Check-in"`,
    `/gen api path=server/src/routes/checkin.ts method=POST name="Checkin"`,
  ];
}

for (const line of lines) {
  const ins = parseLine(line);
  if (!ins || ins.cmd !== "gen") continue;
  if (ins.type === "page") genPage(ins.args);
  else if (ins.type === "api") genApi(ins.args);
  else if (ins.type === "crud") genCrud(ins.args);
  else if (ins.type === "checkin") {
    genPage({ path: "apps/console/src/pages/checkin.tsx", title: "Check-in" });
    genApi({ path: "server/src/routes/checkin.ts", method: "POST", name: "Checkin" });
  } else {
    console.log("⚠ 未支持的类型：", ins.type);
  }
}

// ===== Git + PR =====
if (!process.env.NO_PR) {
  try {
    sh('git config user.name "ai-runner"');
    sh('git config user.email "ai-runner@windsurf.local"');
    const slug = lines[0].replace(/[^\w-]+/g, "_").slice(0, 40) || "gen";
    const branch = `ai/${slug}-${Date.now()}`;
    sh(`git checkout -b ${branch}`);
    if (!sh("git status --porcelain")) { console.log("ℹ️ 无变更，跳过提交/PR"); process.exit(0); }
    sh("git add -A");
    sh(`git commit -m ${JSON.stringify("chore(ai): " + dsl.slice(0, 120))}`);
    sh(`git push -u origin ${branch}`);
    const pr = sh(`gh pr create --base main --head ${branch} --title ${JSON.stringify("Auto Gen")} --body ${JSON.stringify(dsl)}`);
    console.log("✅ PR created:", pr);
  } catch (e) {
    console.error("❌ Git/PR 出错:", e.message);
    process.exit(1);
  }
} else {
  console.log('⏭️  NO_PR=1 set, skipping Git/PR steps.');
}
