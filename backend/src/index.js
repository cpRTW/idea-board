const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const morgan = require('morgan');
const { pool, init } = require('./db');
const app = express();
const PORT = process.env.PORT || 4000;
app.use(cors());
app.use(bodyParser.json());
app.use(morgan('dev'));
app.get('/health', (req,res)=>res.json({ok:true}));
app.get('/ideas', async (req,res)=>{
  try {
    const result = await pool.query('SELECT id, text, upvotes, created_at FROM ideas ORDER BY created_at DESC');
    res.json(result.rows);
  } catch(e){ console.error(e); res.status(500).json({error:'server_error'}); }
});
app.post('/ideas', async (req,res)=>{
  try {
    const {text} = req.body;
    if(!text || typeof text!=='string' || text.trim().length===0)
      return res.status(400).json({error:'Please provide idea text (max 280 characters).'});
    const trimmed = text.trim().slice(0,280);
    const result = await pool.query('INSERT INTO ideas(text) VALUES($1) RETURNING id,text,upvotes,created_at',[trimmed]);
    res.status(201).json(result.rows[0]);
  } catch(e){ console.error(e); res.status(500).json({error:'server_error'}); }
});
app.post('/ideas/:id/upvote', async (req,res)=>{
  try {
    const id = parseInt(req.params.id,10);
    if(Number.isNaN(id)) return res.status(400).json({error:'invalid_id'});
    const update = await pool.query('UPDATE ideas SET upvotes = upvotes + 1 WHERE id = $1 RETURNING id,text,upvotes,created_at',[id]);
    if(update.rowCount===0) return res.status(404).json({error:'not_found'});
    res.json(update.rows[0]);
  } catch(e){ console.error(e); res.status(500).json({error:'server_error'}); }
});
init().then(()=>{app.listen(PORT,()=>console.log(`Backend listening on port ${PORT}`));})
.catch(err=>{console.error('Failed to init DB',err); process.exit(1);});