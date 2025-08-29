import { Router } from 'express';
const router = Router();

type Staff = { id: number, name: string, role: string, score: number };
let seq = 1;
const db: Staff[] = [];

router.get('/', (req, res) => { res.json({ ok:true, items: db }); });
router.post('/', (req, res) => {
  const body = req.body || {};
  const item: Staff = { id: seq++, name: body.name ?? "", role: body.role ?? "", score: body.score ?? 0 } as any;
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
