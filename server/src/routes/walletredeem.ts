import { Router } from 'express';
const router = Router();
router.post('/', async (req, res) => {
  res.json({ ok: true, name: 'WalletRedeem' });
});
export default router;
