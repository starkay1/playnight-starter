import { Router } from 'express';
const router = Router();
router.post('/', async (req, res) => {
  res.json({ ok: true, name: 'Auth' });
});
export default router;
