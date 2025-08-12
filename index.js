const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const multer = require('multer')
const path = require('path')
const Form = require('./models/Form')
const ResponseModel = require('./models/Response')

const app = express()
app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname,'uploads')))

const upload = multer({ dest: 'uploads/' })

const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/form_builder_demo'
mongoose.connect(MONGO).then(()=>console.log('mongo connected')).catch(e=>console.error(e))

app.post('/api/forms', async (req,res)=>{
  try{
    const f = await Form.create(req.body)
    res.json(f)
  }catch(e){ res.status(500).json({error: e.message}) }
})

app.get('/api/forms/:id', async (req,res)=>{
  try{
    const f = await Form.findById(req.params.id)
    if(!f) return res.status(404).json({error:'not found'})
    res.json(f)
  }catch(e){ res.status(500).json({error:e.message}) }
})

app.post('/api/forms/:id/responses', async (req,res)=>{
  try{
    const obj = { formId: req.params.id, answers: req.body.answers || [] }
    const r = await ResponseModel.create(obj)
    res.json(r)
  }catch(e){ res.status(500).json({error:e.message}) }
})

app.post('/api/upload', upload.single('file'), (req,res)=>{
  res.json({ url: req.file ? ('/uploads/'+req.file.filename) : null })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, ()=> console.log('listening on', PORT))
