import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import checkin from './routes/checkin'
import tasks from './routes/tasks';
import staffs from './routes/staffs';
import missions from './routes/missions';
import auth from './routes/auth';
import checkin from './routes/checkin';
import members from './routes/members';
import viplevels from './routes/viplevels';
import wallettxs from './routes/wallettxs';
import referrals from './routes/referrals';
import orders from './routes/orders';
import wallettopup from './routes/wallettopup';
import walletredeem from './routes/walletredeem';

const app = express()
app.use(cors())
app.use('/v1/walletredeem', walletredeem);
app.use('/v1/wallettopup', wallettopup);
app.use('/v1/orders', orders);
app.use('/v1/referrals', referrals);
app.use('/v1/wallettxs', wallettxs);
app.use('/v1/viplevels', viplevels);
app.use('/v1/members', members);
app.use('/v1/auth', auth);
app.use('/v1/missions', missions);
app.use('/v1/staffs', staffs);
app.use('/v1/tasks', tasks);
app.use('/v1/checkin', checkin);
app.use(bodyParser.json())

app.get('/health', (_,res)=> res.json({ok:true}))

// Hooks (mock)
app.post('/v1/hooks/pos/order-completed',(req,res)=>{
  console.log('pos hook', req.body)
  res.json({ ok:true, point_delta: Math.round((req.body?.amount||0)*0.05), level_up:false })
})
app.post('/v1/hooks/ticket/used',(req,res)=>{
  console.log('ticket used', req.body)
  res.json({ ok:true, points: 50 })
})

// Minimal members/quests
app.get('/v1/members/:id',(req,res)=>{
  res.json({ id:req.params.id, level:2, points:1280, balance:5000 })
})
app.get('/v1/quests',(_,res)=>{
  res.json([{id:'q1',title:'Check-in today',reward:50,progress:0},{id:'q2',title:'Sell 3 bottles',reward:300,progress:66}])
})
app.use('/v1/checkin', checkin)
app.use('/v1/tasks', tasks)
app.use('/v1/staffs', staffs)
app.use('/v1/missions', missions)
app.use('/v1/auth', auth)

const port = process.env.PORT || 3001
app.listen(port, ()=> console.log('PlayNight API listening on', port))
