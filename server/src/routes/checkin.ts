import { Router } from 'express'

const router = Router()

router.post('/', (req, res) => {
  res.json({ ok: true, name: 'Checkin' })
})

export default router
